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
 * The POSIX sh probe for Linux and macOS targets. One script per target; every
 * line it prints is "TAG|fields". Nothing in it needs root, and what it cannot
 * read is reported or simply absent. It runs `java -version` only on binaries
 * nobody but root or the scanning user could have written, with
 * JAVA_TOOL_OPTIONS and friends unset so a login shell cannot change the
 * output or inject code. A running JVM's intrinsic-related flags are read from
 * its command line and, when jcmd can attach, from `jcmd <pid> VM.flags -all`.
 *
 * @module
 */

/** Quotes a word for POSIX sh only when it needs quoting. */
export function shQuote(s: string): string {
  if (/^[A-Za-z0-9_\-.\/:@%+,=]+$/.test(s)) return s;
  return `'${s.replace(/'/g, `'\\''`)}'`;
}

/** Search paths are absolute, single-line paths. */
export function assertSafePosixPaths(paths: string[]): void {
  for (const p of paths) {
    if (!p.startsWith("/") || /[\r\n\0]/.test(p)) {
      throw new Error(
        `Refusing searchPath ${
          JSON.stringify(p)
        }: it must be an absolute path on one line`,
      );
    }
  }
}

/**
 * The ownership check the probe applies before it runs `java -version` on, or
 * reads jcmd from, any file: the file and every directory above it owned by
 * root or the scanning user, not writable by others, and writable by its group
 * only when that group is root's (or, on macOS, admin, whose members can sudo).
 * An ACL that lets anyone else write counts as writable too. Defines me, os,
 * adm, acl_ok() and trusted().
 */
export const TRUSTED_SH = `
me=$(id -u)
os=$(uname -s)
adm=0
[ "$os" = Darwin ] && adm=80
acl_ok() {
  m=$(ls -ld "$1" | awk '{ print $1 }')
  [ -n "$m" ] || return 1
  if [ "$os" = Darwin ]; then
    case "$m" in *[+@]) ;; *) return 0;; esac
    ls -lde "$1" | sed 1d | awk -v me="$(id -un)" '
      { k = 0; for (i = 3; i <= NF; i++) if ($i == "allow" || $i == "deny") { k = i; break } }
      k == 0 { bad = 1; next }
      $k == "deny" || $(k + 1) !~ /write|append|add_file|add_subdirectory|delete_child|chown/ { next }
      { w = $2; for (i = 3; i < k; i++) if ($i != "inherited") w = w " " $i }
      w == "user:root" || w == "user:" me || w == "group:admin" || w == "group:wheel" { next }
      { bad = 1 }
      END { exit bad }'
  else
    case "$m" in *+) ;; *) return 0;; esac
    fa=$(getfacl -cpn "$1") && [ -n "$fa" ] || return 1
    printf '%s\\n' "$fa" | awk -F: -v me="$me" -v adm="$adm" '
      $1 != "user" && $1 != "group" || $2 == "" { next }
      { p = $3; if (match($0, /#effective:[rwx-]+/)) p = substr($0, RSTART + 11, RLENGTH - 11) }
      p !~ /w/ { next }
      $1 == "user" && ($2 == 0 || $2 == me) { next }
      $1 == "group" && ($2 == 0 || $2 == adm) { next }
      { bad = 1 }
      END { exit bad }'
  fi
}
# The ownership walk reads each path with ls, not find, so it works on minimal
# images (Amazon Corretto, slim bases) that ship no find. A path is trusted when
# it, and every directory above it, is owned by root or this user, is not
# writable by others (nor by a group other than root's, or macOS admin), and has
# no ACL granting anyone else write. A symlink's own mode is irrelevant; the
# caller checks what it resolves to.
# A single IFS (space and tab) is set for the ls field split and restored at the
# one exit, so a caller that left IFS as ":" (the PATH walk) cannot break the
# split, and set -f (noglob) does not matter since ls output has no glob chars.
# Uses only tr_-prefixed variables, since POSIX sh functions have no locals and
# the caller keeps the resolved binary path in $r.
trusted() {
  tr_t=$1
  tr_ifs=$IFS
  IFS=$(printf ' \\t')
  tr_r=0
  while :; do
    # mode links uid gid ... ; only the first four fields are read.
    set -- $(ls -ldn "$tr_t" 2>/dev/null)
    tr_m=$1; tr_o=$3; tr_g=$4
    if [ -z "$tr_m" ]; then tr_r=1; break; fi
    if [ "$tr_o" != 0 ] && [ "$tr_o" != "$me" ]; then tr_r=1; break; fi
    case "$tr_m" in
      l*) : ;;
      *)
        # other-write (9th mode char) is never allowed.
        case "$tr_m" in ????????w*) tr_r=1; break;; esac
        # group-write (6th mode char) only when the group is root (or macOS admin).
        case "$tr_m" in ?????w*)
          if [ "$tr_g" != 0 ] && [ "$tr_g" != "$adm" ]; then tr_r=1; break; fi;;
        esac
        if ! acl_ok "$tr_t"; then tr_r=1; break; fi
        ;;
    esac
    [ "$tr_t" = / ] && break
    tr_t=$(dirname "$tr_t")
  done
  IFS=$tr_ifs
  return $tr_r
}
`;

/** Builds the sh probe for the given search paths. */
export function buildShProbe(searchPaths: string[]): string {
  assertSafePosixPaths(searchPaths);
  const sp = searchPaths.map(shQuote).join(" ");
  return `
exec 2>/dev/null
LC_ALL=C; export LC_ALL
unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS JDK_JAVA_OPTIONS JAVA_OPTS CLASSPATH
echo "HOSTNAME|$(hostname || cat /etc/hostname)"
echo "UID|$(id -u)"
echo "HOME|$HOME"
echo "KERNEL|$(uname -s)"
echo "ARCH|$(uname -m)"
if [ -r /etc/os-release ]; then
  grep -E '^(ID|VERSION_ID|VERSION_CODENAME|PRETTY_NAME)=' /etc/os-release | tr -d '"' | sed 's/^/OS|/'
elif command -v sw_vers >/dev/null; then
  v=$(sw_vers -productVersion)
  echo "OS|ID=macos"; echo "OS|VERSION_ID=$v"; echo "OS|PRETTY_NAME=macOS $v"
fi
if [ -f /.dockerenv ] || [ -f /run/.containerenv ]; then echo "INCONTAINER|1"; fi
echo "NOW|$(date +%s)"
for t in sudo apt-get dnf yum apk brew systemctl jcmd timeout ss netstat lsof getfacl; do p=$(command -v "$t") && echo "TOOL|$t|$p"; done
TO=$(command -v timeout)
run_to() { if [ -n "$TO" ]; then "$TO" 20 "$@" </dev/null; else "$@" </dev/null; fi; }
${TRUSTED_SH}
# Names and paths anyone can choose never reach the output with a line break or
# a field separator in them.
san() { printf '%s' "$1" | tr '\\r\\n|' '???'; }

# --- CPU: the AVX-512 VBMI gate --------------------------------------------
# The bug is only reachable on x86-64 with AVX-512 VBMI (and BW). Print the
# AVX-512 flags the CPU reports, and whether they could be read at all, so a
# host whose flags are unreadable is judged "unknown", never "safe".
if [ -r /proc/cpuinfo ]; then
  echo "CPUKNOWN|1"
  echo "CPUMODEL|$(san "$(grep -m1 -E '^model name' /proc/cpuinfo | sed 's/^[^:]*: //')")"
  grep -m1 -E '^flags|^Features' /proc/cpuinfo | tr ' ' '\\n' | grep -E '^avx512(_)?(vbmi|bw|f)$' | sort -u | tr '\\n' ' ' | sed 's/^/CPUFLAGS|/;s/ $//'
  echo ""
elif [ "$os" = Darwin ] && command -v sysctl >/dev/null; then
  echo "CPUKNOWN|1"
  echo "CPUMODEL|$(san "$(sysctl -n machdep.cpu.brand_string 2>/dev/null)")"
  # macOS lists AVX-512 features in leaf7; Apple silicon reports none.
  { sysctl -n machdep.cpu.features machdep.cpu.leaf7_features 2>/dev/null; } | tr ' ' '\\n' | tr 'A-Z' 'a-z' | grep -E '^avx512(vbmi|bw|f)$' | sort -u | tr '\\n' ' ' | sed 's/^/CPUFLAGS|/;s/ $//'
  echo ""
else
  echo "CPUKNOWN|0"
fi

# --- Installed JDK packages (the distro's own) ------------------------------
if command -v dpkg-query >/dev/null; then
  dpkg-query -W -f='\${Package}|\${Version}|\${db:Status-Abbrev}\\n' 'openjdk-*-jre*' 'openjdk-*-jdk*' 'temurin-*' 'java-*-openjdk*' 'zulu*' 'msopenjdk-*' 2>/dev/null | awk -F'|' '$3 ~ /^ii/ { print "PKG|dpkg|" $1 "|" $2 }'
fi
if command -v rpm >/dev/null; then
  rpm -qa --qf '%{NAME}|%|EPOCH?{%{EPOCH}:}|%{VERSION}-%{RELEASE}\\n' 2>/dev/null | grep -iE '^(java-[0-9.]+-openjdk|temurin-|zulu|msopenjdk|amazon-corretto|liberica)' | sed 's/^/PKG|rpm|/'
fi
if command -v apk >/dev/null; then
  apk info -v 2>/dev/null | grep -E '^openjdk[0-9]+' | sed 's/^/APKPKG|/'
fi

# --- JDKs on disk -----------------------------------------------------------
seen=""
# Reads a trusted release file's vendor/version keys, "|"-joined.
rel_of() {
  # $1 is a java binary; the release file sits at JAVA_HOME/release.
  home=$(dirname "$(dirname "$1")")
  for r in "$home/release" "$(dirname "$home")/release"; do
    if [ -f "$r" ] && trusted "$r"; then
      impl=$(sed -n 's/^IMPLEMENTOR="\\{0,1\\}\\([^"]*\\)"\\{0,1\\}$/\\1/p' "$r" | head -n 1)
      implv=$(sed -n 's/^IMPLEMENTOR_VERSION="\\{0,1\\}\\([^"]*\\)"\\{0,1\\}$/\\1/p' "$r" | head -n 1)
      jv=$(sed -n 's/^JAVA_VERSION="\\{0,1\\}\\([^"]*\\)"\\{0,1\\}$/\\1/p' "$r" | head -n 1)
      printf '%s|%s|%s' "$(san "$impl")" "$(san "$implv")" "$(san "$jv")"
      return
    fi
  done
  printf '||'
}
# Finds the owning package of a system path, when a package manager knows it.
owner() {
  o=""
  case "$1" in */Cellar/*|*/opt/openjdk*) o="brew";; esac
  [ -z "$o" ] && command -v dpkg >/dev/null && o=$(dpkg -S "$1" 2>/dev/null | grep -v '^diversion' | head -n 1 | cut -d: -f1)
  [ -z "$o" ] && command -v rpm >/dev/null && o=$(rpm -qf --qf '%{NAME}' "$1" 2>/dev/null | grep -v ' ' | head -n 1)
  [ -z "$o" ] && command -v apk >/dev/null && o=$(apk info --who-owns "$1" 2>/dev/null | sed -n 's/.* is owned by //p' | head -n 1)
  printf '%s' "$o"
}
# The source bucket a path falls in, for the report.
source_of() {
  case "$1" in
    */.sdkman/*) printf sdkman;;
    */Cellar/*|*/homebrew/*|*/opt/openjdk*) printf brew;;
    /usr/lib/jvm/*|/usr/lib64/jvm/*|/etc/alternatives/*) printf distro;;
    *) printf upstream;;
  esac
}
check_java() {
  [ -f "$1" ] && [ -x "$1" ] || return
  # Resolve symlinks so the real target (and its parents) is what gets trusted.
  # Without a working readlink -f, a symlink target cannot be verified, so the
  # binary is reported but never run.
  if r=$(readlink -f "$1" 2>/dev/null) && [ -n "$r" ]; then :; else
    if [ -L "$1" ]; then
      echo "NOTRUN|$(san "$1")|$(printf '%s' "$1" | sed -n 's|.*/\\([0-9][0-9._]*\\).*|\\1|p')"
      return
    fi
    r=$1
  fi
  case " $seen " in *" $r "*) return;; esac
  seen="$seen $r"
  rs=$(san "$r")
  if ! trusted "$r"; then
    # Not run: its version is taken from its path if a version is in it.
    echo "NOTRUN|$rs|$(printf '%s' "$rs" | sed -n 's|.*/\\([0-9][0-9._]*\\).*|\\1|p')"
    return
  fi
  rel=$(rel_of "$r")
  # Also refuse to run java when the libraries it loads from JAVA_HOME/lib could
  # be written by others (a partial chown): the launcher would run their libjvm.
  home=$(dirname "$(dirname "$r")")
  for lib in "$home/lib/server/libjvm.so" "$home/lib/libjli.so" "$home/lib/jli/libjli.so" "$home/lib/server/libjvm.dylib" "$home/jre/lib/server/libjvm.so"; do
    [ -e "$lib" ] || continue
    if ! trusted "$lib"; then
      echo "NOTRUN|$rs|$(printf '%s' "$rs" | sed -n 's|.*/\\([0-9][0-9._]*\\).*|\\1|p')"
      return
    fi
  done
  # java -version writes to stderr; fold it to one sanitized line.
  vout=$(run_to "$r" -version 2>&1 | tr '\\r\\n' '  ' | sed 's/  */ /g')
  echo "JDK|$rs|$(source_of "$r")|$(owner "$r")|$rel|$(san "$vout")"
}
# PATH, split on ":" only, globbing off.
oldifs=$IFS; IFS=:; set -f
for d in $PATH; do [ -n "$d" ] && check_java "$d/java"; done
IFS=$oldifs; set +f
[ -n "$JAVA_HOME" ] && check_java "$JAVA_HOME/bin/java"
for d in \\
  /usr/bin /usr/lib/jvm/*/bin /usr/lib/jvm/*/jre/bin /usr/lib64/jvm/*/bin \\
  /opt/java/*/bin /opt/*/jdk*/bin /opt/*jdk*/bin /opt/*/*/bin \\
  /opt/homebrew/opt/openjdk*/bin /opt/homebrew/opt/openjdk*/libexec/openjdk.jdk/Contents/Home/bin \\
  /usr/local/opt/openjdk*/bin \\
  /Library/Java/JavaVirtualMachines/*/Contents/Home/bin \\
  /Library/Internet\\ Plug-Ins/JavaAppletPlugin.plugin/Contents/Home/bin; do
  check_java "$d/java"
done
homes="$HOME"
[ "$(id -u)" = 0 ] && homes="$homes /root"
for h in /home/* /Users/*; do [ -d "$h" ] && [ "$h" != "$HOME" ] && homes="$homes $h"; done
for h in $homes; do
  for d in \\
    "$h"/.sdkman/candidates/java/*/bin \\
    "$h"/.jabba/jdk/*/bin "$h"/.jabba/jdk/*/Contents/Home/bin \\
    "$h"/.asdf/installs/java/*/bin \\
    "$h"/.local/share/mise/installs/java/*/bin \\
    "$h"/Library/Java/JavaVirtualMachines/*/Contents/Home/bin; do
    check_java "$d/java"
  done
done

# --- Running JVMs -----------------------------------------------------------
# A JVM's intrinsic-related flags: explicit -XX on the command line, and, when
# jcmd can attach, the resolved VM.flags. A JVM already running with the decode
# intrinsic off (UseBASE64Intrinsics false, the stub in DisableIntrinsic, or
# UseAVX below 3) cannot reach the bug. jcmd is only run after the same
# ownership check applied to java: resolve it and refuse a binary another user
# could have written, so a root scan never runs someone else's jcmd.
JCMD=$(command -v jcmd 2>/dev/null)
if [ -n "$JCMD" ]; then
  if j=$(readlink -f "$JCMD" 2>/dev/null) && [ -n "$j" ]; then JCMD=$j
  elif [ -L "$JCMD" ]; then JCMD=""; fi
  if [ -n "$JCMD" ] && ! trusted "$JCMD"; then JCMD=""; fi
  [ -z "$JCMD" ] && echo "NOTCHECKED|jcmd was not run (missing, unresolvable, or writable by someone other than root or the scanning user); running JVMs' flags were read from the command line only"
fi
# jcmd starts a JVM, so bound it tighter than the main 20s and call it once.
jc() { if [ -n "$TO" ]; then "$TO" 8 "$@" </dev/null; else "$@" </dev/null; fi; }
# Pulls the flags of interest out of a blob, normalizing the jcmd "Name = value"
# form (VM.flags -all) to "Name=value" so the value is kept, and preserving a
# -XX:[+-]Name command-line token as-is.
flag_hints() {
  printf '%s\\n' "$1" | sed -E 's/(UseAVX|UseBASE64Intrinsics|DisableIntrinsic)[[:space:]]*=[[:space:]]*([^[:space:]]+)/\\1=\\2/g' | tr ' ' '\\n' | grep -iE 'UseAVX|UseBASE64Intrinsics|DisableIntrinsic' | tr '\\n' ' '
}
if [ -d /proc/1 ]; then
  if [ "$(id -u)" = 0 ]; then echo "PROCSCOPE|all"; else echo "PROCSCOPE|own"; fi
  incont=0
  { [ -f /.dockerenv ] || [ -f /run/.containerenv ]; } && incont=1
  for p in /proc/[0-9]*; do
    # On a host, skip container processes: they run their image's own JVM,
    # which the host cannot fix; scan the container instead.
    [ "$incont" = 0 ] && grep -qE 'docker-[0-9a-f]{12,}[.]scope|/docker/[0-9a-f]{12,}|kubepods|libpod-[0-9a-f]|crio-[0-9a-f]|/lxc/|lxc[.]payload' "$p/cgroup" 2>/dev/null && continue
    e=$(readlink "$p/exe" 2>/dev/null) || continue
    # A JVM: the launcher is java, or the process maps libjvm.
    case "$(basename "\${e% (deleted)}")" in
      java|javaw) ;;
      *) grep -qE 'libjvm[.](so|dylib)' "$p/maps" 2>/dev/null || continue;;
    esac
    i=\${p#/proc/}
    comm=$(san "$(cat "$p/comm" 2>/dev/null)")
    # Explicit -XX flags on the command line (NUL-separated argv).
    cl=$(tr '\\0' ' ' < "$p/cmdline" 2>/dev/null)
    hints=$(flag_hints "$cl")
    # Whether the running binary was replaced on disk: the process is still
    # executing the old (possibly vulnerable) code even if a fixed build is now
    # installed at the same path.
    case "$e" in *" (deleted)") del=1;; *) del=0;; esac
    # The resolved flags, when jcmd can attach to this process as us. One call:
    # the version comes from matching this exe to the inventoried JDK. jcmd
    # attaches by sending SIGQUIT, so only attach when the JVM catches it — a JVM
    # started with -Xrs does not, and an old jcmd would kill it. SigCgt is a hex
    # signal mask; SIGQUIT is signal 3, bit value 4.
    if [ -n "$JCMD" ]; then
      scg=$(awk '/^SigCgt:/ { print $2; exit }' "$p/status" 2>/dev/null)
      case "$scg" in *[!0-9a-fA-F]*|"") scg="";; esac
      if [ -n "$scg" ] && [ "$(( 0x$scg & 4 ))" -ne 0 ]; then
        vf=$(jc "$JCMD" "$i" VM.flags -all 2>/dev/null | tr '\\r\\n' '  ')
        [ -n "$vf" ] && hints="$hints $(flag_hints "$vf")"
      fi
    fi
    # The real uid; a system service's unit when this is one.
    pu=$(awk '/^Uid:/ { print $2; exit }' "$p/status" 2>/dev/null)
    u=$(grep -m1 -oE '^[0-9]+:[^:]*:/system[.]slice/[^/]+[.]service$' "$p/cgroup" 2>/dev/null | sed 's|.*/||')
    echo "PROC|$i|$comm|$(san "$u")|$pu|$(san "\${e% (deleted)}")|$(san "$hints")|$del"
  done
else
  echo "PROCSCOPE|none"
fi

# --- Exposure: listening sockets owned by a JVM -----------------------------
if command -v ss >/dev/null; then ss -H -ltnp 2>/dev/null | tr '\\r|' '??' | awk '$1 == "LISTEN" && $2 ~ /^[0-9]+$/ && $3 ~ /^[0-9]+$/ && $4 ~ /.:[0-9*]+$/ { print "LISTEN|" $0 }'
elif command -v netstat >/dev/null && netstat -ltnp >/dev/null 2>&1; then netstat -ltnp 2>/dev/null | tr '\\r|' '??' | awk '$1 ~ /^tcp/ && $2 ~ /^[0-9]+$/ && $3 ~ /^[0-9]+$/ && $4 ~ /.:[0-9*]+$/ && $6 == "LISTEN" { print "LISTEN|" $0 }'
elif command -v lsof >/dev/null; then lsof -nP -iTCP -sTCP:LISTEN 2>/dev/null | tr '\\r|' '??' | awk 'NR > 1 && NF >= 9 { print "LSOF|" $1 "|" $2 "|" $9 }'
else echo "NOLISTEN|1"; fi
for sp in ${sp}; do [ -d "$sp" ] || echo "NOSEARCHPATH|$sp"; done
echo "END|1"
`;
}
