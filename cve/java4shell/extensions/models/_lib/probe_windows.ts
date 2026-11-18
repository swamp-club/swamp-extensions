// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

/**
 * The Windows probe, run by Windows PowerShell 5.1 or later when a host has no
 * sh. It prints the same tagged lines as the sh probe. A JDK's vendor and
 * version come from its release file and the java.exe version resource, so it
 * never runs java. Windows has no uid: "UID|0" means an elevated administrator.
 *
 * The CPU gate uses the .NET intrinsic Avx512Vbmi.IsSupported, which exists on
 * PowerShell 7 (.NET Core 7+). On Windows PowerShell 5.1 (.NET Framework) the
 * type is absent, so an x86-64 host's gate is left unknown rather than assumed
 * safe.
 *
 * @module
 */

/** Builds the Windows probe. Search paths are accepted but not used for Java. */
export function buildWindowsProbe(_searchPaths: string[] = []): string {
  return `
$ErrorActionPreference = 'SilentlyContinue'
$ProgressPreference = 'SilentlyContinue'
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}
function Say([string]$s) { [Console]::Out.WriteLine($s) }
function San([string]$s) { if ($null -eq $s) { return '' }; return ($s -replace '[\\r\\n|]', '?') }
Say ('HOSTNAME|' + [Environment]::MachineName)
Say 'KERNEL|Windows'
Say ('HOME|' + $env:USERPROFILE)
try {
  $cv = Get-ItemProperty 'HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion'
  $name = [string]$cv.ProductName
  if ([int]$cv.CurrentBuild -ge 22000) { $name = $name -replace '^Windows 10', 'Windows 11' }
  if ($cv.DisplayVersion) { $name = $name + ' ' + $cv.DisplayVersion }
  Say 'OS|ID=windows'
  Say ('OS|VERSION_ID=' + $cv.CurrentMajorVersionNumber + '.' + $cv.CurrentMinorVersionNumber + '.' + $cv.CurrentBuild)
  Say ('OS|PRETTY_NAME=' + (San $name))
} catch { Say 'OS|ID=windows' }
$admin = $false
try {
  $me = [Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()
  $admin = $me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
} catch {}
if ($admin) { Say 'UID|0' } else { Say 'UID|1' }
if (Get-Service cexecsvc) { Say 'INCONTAINER|1' }
Say ('NOW|' + [DateTimeOffset]::UtcNow.ToUnixTimeSeconds())
foreach ($t in @('winget', 'scoop', 'choco')) { $c = Get-Command $t -CommandType Application | Select-Object -First 1; if ($c) { Say ('TOOL|' + $t + '|' + $c.Source) } }

# --- CPU: the AVX-512 VBMI gate --------------------------------------------
# PROCESSOR_ARCHITECTURE of the OS; a 32-bit shell on 64-bit Windows reports
# the WOW value, so prefer the native one when present.
$pa = $env:PROCESSOR_ARCHITEW6432; if (-not $pa) { $pa = $env:PROCESSOR_ARCHITECTURE }
$arch = switch ($pa) { 'AMD64' { 'x86_64' } 'ARM64' { 'arm64' } 'X86' { 'i686' } default { [string]$pa } }
Say ('ARCH|' + $arch)
# Avx512Vbmi.IsSupported exists on .NET Core 7+ (PowerShell 7). On Windows
# PowerShell 5.1 the type is absent and the call throws, leaving the gate
# unknown on x86-64 (never assumed safe).
$vbmi = $null
try { $vbmi = [System.Runtime.Intrinsics.X86.Avx512Vbmi]::IsSupported } catch { $vbmi = $null }
if ($null -ne $vbmi) {
  Say 'CPUKNOWN|1'
  try { Say ('CPUMODEL|' + (San ([string]((Get-CimInstance Win32_Processor | Select-Object -First 1).Name)))) } catch {}
  $flags = @()
  if ($vbmi) { $flags += 'avx512vbmi' }
  try { if ([System.Runtime.Intrinsics.X86.Avx512BW]::IsSupported) { $flags += 'avx512bw' } } catch {}
  if ($flags.Count -gt 0) { Say ('CPUFLAGS|' + ($flags -join ' ')) }
} else {
  Say 'CPUKNOWN|0'
}

# --- JDKs on disk -----------------------------------------------------------
$jseen = @{}
function Jdk([string]$f) {
  if (-not $f -or -not (Test-Path -LiteralPath $f -PathType Leaf)) { return }
  $i = Get-Item -LiteralPath $f -Force
  $k = $i.FullName.ToLower()
  if ($jseen.ContainsKey($k)) { return }
  $jseen[$k] = 1
  $vi = $i.VersionInfo
  $vout = San ((([string]$vi.CompanyName) + ' ' + ([string]$vi.FileDescription) + ' ' + ([string]$vi.ProductVersion)).Trim())
  # Use $jhome: the automatic HOME variable is read-only, and PowerShell names
  # are case-insensitive, so assigning to it fails and leaves the profile path.
  $jhome = Split-Path (Split-Path $i.FullName -Parent) -Parent
  $impl = ''; $implv = ''; $jv = ''
  foreach ($relDir in @($jhome, (Split-Path $jhome -Parent))) {
    $rel = Join-Path $relDir 'release'
    if (Test-Path -LiteralPath $rel -PathType Leaf) {
      foreach ($line in Get-Content -LiteralPath $rel) {
        if ($line -match '^IMPLEMENTOR=\"?([^\"]*)\"?$') { $impl = $Matches[1] }
        elseif ($line -match '^IMPLEMENTOR_VERSION=\"?([^\"]*)\"?$') { $implv = $Matches[1] }
        elseif ($line -match '^JAVA_VERSION=\"?([^\"]*)\"?$') { $jv = $Matches[1] }
      }
      break
    }
  }
  if (-not $jv) { $jv = [string]$vi.ProductVersion }
  $src = if ($i.FullName -match '(?i)\\\\scoop\\\\|\\\\chocolatey\\\\') { 'upstream' } else { 'vendor' }
  Say ('JDK|' + (San $i.FullName) + '|' + $src + '||' + (San $impl) + '|' + (San $implv) + '|' + (San $jv) + '|' + $vout)
}
$homes = @($env:USERPROFILE)
if ($admin) { foreach ($u in Get-ChildItem -LiteralPath (Join-Path $env:SystemDrive 'Users') -Directory -Force) { if ($u.FullName -ne $env:USERPROFILE) { $homes += $u.FullName } } }
$pf86 = [Environment]::GetEnvironmentVariable('ProgramFiles(x86)')
$pfs = @($env:ProgramFiles, $pf86) | Where-Object { $_ }
$dirs = @()
foreach ($d in ($env:PATH -split ';')) { if ($d) { $dirs += $d.Trim('\"') } }
if ($env:JAVA_HOME) { $dirs += (Join-Path $env:JAVA_HOME 'bin') }
# Vendor install roots, one and two directories deep (vendor\jdk-x\bin).
$globs = @()
foreach ($b in $pfs) {
  $globs += @(
    (Join-Path $b 'Java\\*\\bin'),
    (Join-Path $b 'Eclipse Adoptium\\*\\bin'),
    (Join-Path $b 'Eclipse Foundation\\*\\bin'),
    (Join-Path $b 'Amazon Corretto\\*\\bin'),
    (Join-Path $b 'Microsoft\\*\\bin'),
    (Join-Path $b 'Zulu\\*\\bin'),
    (Join-Path $b 'BellSoft\\*\\bin'),
    (Join-Path $b 'Semeru\\*\\bin'),
    (Join-Path $b 'IBM\\*\\bin'),
    (Join-Path $b 'RedHat\\*\\bin'),
    (Join-Path $b 'AdoptOpenJDK\\*\\bin'),
    (Join-Path $b 'OpenJDK\\*\\bin')
  )
}
$globs += @('C:\\ProgramData\\chocolatey\\lib\\*jdk*\\tools\\*\\bin', 'C:\\ProgramData\\scoop\\apps\\*\\current\\bin')
foreach ($h in $homes) {
  $globs += @(
    (Join-Path $h 'scoop\\apps\\*\\current\\bin'),
    (Join-Path $h '.jdks\\*\\bin'),
    (Join-Path $h '.sdkman\\candidates\\java\\*\\bin')
  )
}
foreach ($g in $globs) { foreach ($i in Get-Item -Path $g -Force) { if ($i.PSIsContainer) { $dirs += $i.FullName } } }
foreach ($d in $dirs) { Jdk (Join-Path $d 'java.exe') }

# --- Running JVMs -----------------------------------------------------------
if ($admin) { Say 'PROCSCOPE|all' } else { Say 'PROCSCOPE|own' }
$procs = @{}
try {
  foreach ($p in Get-CimInstance Win32_Process) {
    $procs[[int]$p.ProcessId] = $p.Name
    if ($p.Name -notmatch '^(?i)javaw?\\.exe$') { continue }
    $cl = [string]$p.CommandLine
    $hints = (($cl -split '\\s+') | Where-Object { $_ -match '(?i)UseAVX|UseBASE64Intrinsics|DisableIntrinsic' }) -join ' '
    Say ('PROC|' + $p.ProcessId + '|' + (San $p.Name) + '|||' + (San ([string]$p.ExecutablePath)) + '|' + (San $hints) + '|0')
  }
} catch {}

# --- Exposure: listening sockets --------------------------------------------
try {
  foreach ($l in (netstat -ano -p TCP) + (netstat -ano -p TCPv6)) {
    $t = $l.Trim() -split '\\s+'
    # A listening socket's foreign address is *:0; matching that instead of the
    # localized state word keeps this working on non-English Windows.
    if ($t.Count -lt 5 -or $t[0] -notmatch '^TCP' -or $t[2] -notmatch ':0$') { continue }
    $id = [int]$t[$t.Count - 1]
    Say ('LISTEN|LISTEN 0 0 ' + $t[1] + ' ' + $t[2] + ' users:((\"' + (San $procs[$id]) + '\",pid=' + $id + '))')
  }
} catch { Say 'NOLISTEN|1' }
Say 'END|1'
`;
}
