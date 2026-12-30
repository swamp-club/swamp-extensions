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
 * The read-only POSIX shell probe that gathers the preconditions for
 * glib*hit (CVE-2026-136270) on a target: the libc and its version, the
 * installed glibc package release, the translation catalogs setuid programs
 * read, and the setuid programs present. It emits `KEY=value` lines only and
 * never changes the target. Nothing it reads needs root.
 *
 * The script is BusyBox/ash-safe (no bashisms), so it also runs on Alpine and
 * in slim images. It is a JavaScript template, so it never writes a dollar
 * sign followed by a brace (that would interpolate): the dpkg format string
 * is split across two quoted words instead.
 *
 * It is built from two parts so the file-scanning functions can be tested
 * against fixture trees: {@link PROBE_FUNCTIONS} reads every scanned path
 * under `GLIBCHIT_ROOT`, and {@link PROBE_MAIN} clears `GLIBCHIT_ROOT` on its
 * first line, so a variable inherited from the target's environment can never
 * move the paths. {@link PROBE_SCRIPT} is exactly the two joined.
 *
 * @module
 */

/** The marker the analyser keys every probe line on. */
export const PROBE_PREFIX = "GLIBCHIT";

/**
 * The gettext domains the exploited setuid programs read: their own
 * (util-linux for su, umount and, on RPM distributions, chfn; shadow for
 * passwd and, on Debian, chfn; passwd on Fedora and RHEL; sudo and sudoers),
 * glibc's own messages (libc), PAM's prompts (Linux-PAM), the password
 * quality modules `passwd` loads for a user changing their own password
 * (libpwquality, cracklib) and pkexec's (polkit-1).
 */
export const CATALOG_DOMAINS = [
  "libc",
  "util-linux",
  "shadow",
  "passwd",
  "sudo",
  "sudoers",
  "Linux-PAM",
  "polkit-1",
  "libpwquality",
  "cracklib",
];

/** Where gettext catalogs live: the default, Ubuntu's language packs, /usr/local. */
export const LOCALE_DIRS = [
  "/usr/share/locale",
  "/usr/share/locale-langpack",
  "/usr/local/share/locale",
];

/** Directories searched for setuid programs, each with its search depth. */
export const SETUID_DIRS: Array<[string, number]> = [
  ["/usr/bin", 1],
  ["/bin", 1],
  ["/usr/sbin", 1],
  ["/sbin", 1],
  ["/usr/local/bin", 1],
  ["/usr/local/sbin", 1],
  ["/usr/libexec", 3],
  ["/usr/lib", 3],
  ["/usr/lib64", 3],
];

const NAME_TESTS = CATALOG_DOMAINS.map((d) => `-name '${d}.mo'`).join(" -o ");

/** Shell functions only; every scanned path is read under GLIBCHIT_ROOT. */
export const PROBE_FUNCTIONS = String.raw`
P=GLIBCHIT
emit() { printf '%s_%s=%s\n' "$P" "$1" "$2"; }

# Whether find is installed and takes every option the scans use (a BusyBox
# find can be built without -mindepth or -perm). Without it the scans emit
# no result at all, so a target is never read as having none.
glibchit_find_ok() {
  command -v find >/dev/null 2>&1 || return 1
  find / -mindepth 0 -maxdepth 0 -type d -perm -0000 >/dev/null 2>&1
}

# Translation catalogs of the domains setuid programs read, as
# "domain|path" lines, at most 40, then a count of every one found. A locale
# directory that exists but cannot be listed is reported, so a scan that could
# not look is never read as "none installed".
glibchit_catalogs() {
  local d all found n unreadable
  if ! glibchit_find_ok; then
    emit SCAN_TOOL missing
    return 0
  fi
  all=""
  unreadable=no
  for d in ${LOCALE_DIRS.join(" ")}; do
    [ -e "$GLIBCHIT_ROOT$d" ] || continue
    if [ ! -r "$GLIBCHIT_ROOT$d" ] || [ ! -x "$GLIBCHIT_ROOT$d" ]; then
      unreadable=yes
      continue
    fi
    # find exits non-zero when it could not read part of the tree.
    found=$(find "$GLIBCHIT_ROOT$d" -mindepth 3 -maxdepth 3 -type f \( ${NAME_TESTS} \) 2>/dev/null) || unreadable=yes
    [ -n "$found" ] && all="$all
$found"
  done
  n=$(printf '%s\n' "$all" | grep -c .)
  printf '%s\n' "$all" | grep . | head -n 40 | while IFS= read -r f; do
    emit CATALOG "$(basename "$f" .mo)|$(printf '%s' "$f" | sed "s|^$GLIBCHIT_ROOT||")"
  done
  emit CATALOG_COUNT "$n"
  emit CATALOG_UNREADABLE "$unreadable"
}

# The installed libc6 version(s) from dpkg-query, one per architecture.
# Instances removed but kept for their config files ("rc") still list their
# old version, so only installed ones count: the second letter of the status
# is the current state, so a held libc6 ("hi") counts too.
glibchit_dpkg_query() {
  dpkg-query -W -f '$''{db:Status-Abbrev}|$''{Version}\n' libc6 2>/dev/null | awk -F'|' '$1 ~ /^.i/ { print $2 }' | while IFS= read -r v; do
    [ -n "$v" ] && emit PKG_VERSION "$v"
  done
}

# The installed libc6 version(s) read from dpkg's status file, for images
# that dropped dpkg-query: one per installed architecture.
glibchit_dpkg_status() {
  awk '/^Package: / { p = $2 } /^Status: / { s = $0 } /^Version: / { v = $2 }
    /^$/ { if (p == "libc6" && s ~ / installed$/) print v; p = ""; s = ""; v = "" }
    END { if (p == "libc6" && s ~ / installed$/) print v }' "$GLIBCHIT_ROOT/var/lib/dpkg/status" 2>/dev/null | while IFS= read -r v; do
    [ -n "$v" ] && emit PKG_VERSION "$v"
  done
}

# Setuid regular files under the usual program directories, as "path|uid"
# lines, at most 100. A directory given as a symlink (merged /usr) is not
# followed, so nothing is listed twice.
glibchit_setuid() {
  local spec dir depth list
  if ! glibchit_find_ok; then
    emit SCAN_TOOL missing
    return 0
  fi
  # A directory find could not read in full leaves a marker line, so a
  # partial scan is never reported as a complete one.
  list=$(for spec in ${SETUID_DIRS.map(([d, n]) => `${d}:${n}`).join(" ")}; do
    dir=$(printf '%s' "$spec" | cut -d: -f1)
    depth=$(printf '%s' "$spec" | cut -d: -f2)
    [ -d "$GLIBCHIT_ROOT$dir" ] || continue
    [ -L "$GLIBCHIT_ROOT$dir" ] && continue
    find "$GLIBCHIT_ROOT$dir" -maxdepth "$depth" -type f -perm -4000 2>/dev/null || echo "@partial@"
  done)
  printf '%s\n' "$list" | grep -v '^@partial@$' | grep . | head -n 100 | while IFS= read -r f; do
    uid=$(ls -ln "$f" 2>/dev/null | awk '{ print $3 }')
    emit SETUID "$(printf '%s' "$f" | sed "s|^$GLIBCHIT_ROOT||")|$uid"
  done
  if printf '%s\n' "$list" | grep -qx '@partial@'; then
    emit SETUID_SCAN partial
  else
    emit SETUID_SCAN ok
  fi
}
`;

/** The probe itself: facts about the target, then the two scans. */
export const PROBE_MAIN = String.raw`
GLIBCHIT_ROOT=

emit HOSTNAME "$(hostname 2>/dev/null || cat /etc/hostname 2>/dev/null)"
emit UNAME "$(uname -s 2>/dev/null)"
emit UID "$(id -u 2>/dev/null)"

if [ -r /etc/os-release ]; then
  osr() { awk -F= -v k="$1" '$1 == k { v = substr($0, length(k) + 2); gsub(/^"|"$/, "", v); print v; exit }' /etc/os-release; }
  emit OS_ID "$(osr ID)"
  emit OS_VER "$(osr VERSION_ID)"
  emit OS_CODENAME "$(osr VERSION_CODENAME)"
  emit OS_ID_LIKE "$(osr ID_LIKE)"
  emit OS_PRETTY "$(osr PRETTY_NAME)"
fi

if [ -e /.dockerenv ] || [ -e /run/.containerenv ] || grep -qE 'docker|kubepods|containerd|libpod' /proc/1/cgroup 2>/dev/null; then
  emit CONTAINER yes
else
  emit CONTAINER no
fi
emit NNP "$(awk '/^NoNewPrivs:/ { print $2 }' /proc/self/status 2>/dev/null)"

# libc: glibc answers getconf GNU_LIBC_VERSION; musl has its own loader.
gv=$(getconf GNU_LIBC_VERSION 2>/dev/null | awk '{ print $2 }')
if [ -n "$gv" ]; then
  emit LIBC glibc
  emit GLIBC_VERSION "$gv"
elif ls /lib/ld-musl-*.so.1 >/dev/null 2>&1; then
  emit LIBC musl
elif ldd --version 2>&1 | head -n 1 | grep -qiE 'glibc|gnu libc'; then
  emit LIBC glibc
  emit GLIBC_VERSION "$(ldd --version 2>&1 | head -n 1 | awk '{ print $NF }')"
elif ls /lib/libc.so.6 /lib64/libc.so.6 /lib/*-linux-gnu/libc.so.6 /usr/lib/*-linux-gnu/libc.so.6 /usr/lib64/libc.so.6 >/dev/null 2>&1; then
  emit LIBC glibc
else
  emit LIBC unknown
fi

# The installed glibc package: its release, not the upstream version,
# says whether a distribution backport is in.
# dpkg-query only counts when it knows libc6: an RPM host can carry dpkg
# (EPEL, Fedora) for building packages.
if command -v dpkg-query >/dev/null 2>&1 && dpkg-query -W libc6 >/dev/null 2>&1; then
  emit PKG_MANAGER dpkg
  glibchit_dpkg_query
elif command -v rpm >/dev/null 2>&1; then
  emit PKG_MANAGER rpm
  rpm -q --qf '%{VERSION}-%{RELEASE}\n' glibc 2>/dev/null | grep -v 'not installed' | while IFS= read -r v; do
    [ -n "$v" ] && emit PKG_VERSION "$v"
  done
elif command -v pacman >/dev/null 2>&1; then
  emit PKG_MANAGER pacman
  v=$(pacman -Q glibc 2>/dev/null | awk '{ print $2 }')
  [ -n "$v" ] && emit PKG_VERSION "$v"
elif command -v apk >/dev/null 2>&1; then
  emit PKG_MANAGER apk
elif [ -r /var/lib/dpkg/status ]; then
  # A slim image that dropped dpkg-query keeps the database it reads.
  emit PKG_MANAGER dpkg
  emit PKG_SOURCE status-file
  glibchit_dpkg_status
else
  emit PKG_MANAGER none
  # An rpm database without rpm: the vendor's release cannot be read.
  if [ -d /var/lib/rpm ] || [ -d /usr/lib/sysimage/rpm ]; then
    emit PKG_DB rpm
  fi
fi

glibchit_catalogs
glibchit_setuid

emit DONE 1
`;

/** The full probe script fed to `sh -s`. */
export const PROBE_SCRIPT = PROBE_FUNCTIONS + PROBE_MAIN;
