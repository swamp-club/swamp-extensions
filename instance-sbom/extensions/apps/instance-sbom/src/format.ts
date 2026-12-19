export type View = "instances" | "find" | "export";

export interface Route {
  readonly view: View;
  /** an open instance's row key */
  readonly instance: string | null;
}

export function routePath(route: Route): string {
  if (route.instance !== null) {
    return `/instance/${encodeURIComponent(route.instance)}`;
  }
  return route.view === "instances" ? "/" : `/${route.view}`;
}

export function parseRoute(path: string): Route {
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "instance" && parts[1] !== undefined) {
    try {
      return { view: "instances", instance: decodeURIComponent(parts[1]) };
    } catch {
      return { view: "instances", instance: null };
    }
  }
  if (parts[0] === "find" || parts[0] === "export") {
    return { view: parts[0], instance: null };
  }
  return { view: "instances", instance: null };
}

/** the keys that open a focused row, as a button's would */
export function opensRow(key: string): boolean {
  return key === "Enter" || key === " ";
}

export function ago(iso: string | null, now: number): string {
  if (iso === null) return "never";
  const at = Date.parse(iso);
  if (!Number.isFinite(at)) return "unknown";
  const s = Math.max(0, Math.round((now - at) / 1000));
  if (s < 60) return `${s} s ago`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}

export function bytes(n: number | null): string {
  if (n === null) return "—";
  const units = ["B", "KiB", "MiB", "GiB", "TiB"];
  let v = n;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u++;
  }
  return `${v >= 10 || u === 0 ? Math.round(v) : v.toFixed(1)} ${units[u]}`;
}

/** the first block of a UUID is enough to tell instances apart on screen */
export function shortId(id: string | null): string {
  return id === null ? "—" : id.split("-")[0];
}

const OS_NAMES: Record<string, string> = {
  macos: "macOS",
  darwin: "macOS",
  debian: "Debian",
  ubuntu: "Ubuntu",
  alpine: "Alpine",
  fedora: "Fedora",
  rhel: "RHEL",
  centos: "CentOS",
  rocky: "Rocky Linux",
  almalinux: "AlmaLinux",
  amzn: "Amazon Linux",
  windows: "Windows",
  linux: "Linux",
};

/** one form for every OS: its short name and version, never the distribution's long description */
export function osDisplayName(id: string): string {
  const key = id.toLowerCase();
  return OS_NAMES[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
}

export function osLabel(
  machine: {
    os: string | null;
    osName: string | null;
    osVersion: string | null;
  },
): string {
  const id = (machine.osName ?? machine.os ?? "").toLowerCase();
  if (id === "") return "—";
  const name = osDisplayName(id);
  return machine.osVersion ? `${name} ${machine.osVersion}` : name;
}

const RUNTIMES: Record<string, string> = {
  host: "Host",
  container: "Container",
  kubernetes: "Kubernetes",
};

export function runtimeLabel(runtime: string | null): string {
  if (runtime === null || runtime === "") return "—";
  return RUNTIMES[runtime] ?? runtime;
}

/** the viewer's local date and time to the minute; the exact instant is the hover title */
export function localTime(iso: string, locale?: string): string {
  const at = Date.parse(iso);
  if (!Number.isFinite(at)) return "unknown";
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(at);
}
