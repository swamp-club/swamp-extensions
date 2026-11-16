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

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  applySudo,
  type ArgvContext,
  argvRemoteCommand,
  atomicCleanupCommand,
  atomicFinalizeCommand,
  atomicPrepareCommand,
  buildCopyArgv,
  buildExecArgv,
  forwardedEnv,
  hostKeyOpts,
  posixQuote,
  probeKnownHostsCommand,
  rsyncQuoteArg,
  scriptRemoteCommand,
  sendEnvKeys,
  spawnEnv,
  stagingPath,
} from "./runner.ts";
import { type EffectiveHost, effectiveHosts } from "./hosts.ts";
import { GlobalArgsSchema } from "./schemas.ts";

const BINARIES = {
  ssh: "ssh",
  scp: "scp",
  rsync: "rsync",
  tailscale: "tailscale",
  sshpass: "sshpass",
};

function ctx(over: Partial<ArgvContext> = {}): ArgvContext {
  return {
    binaries: BINARIES,
    controlPath: over.controlPath,
    sendEnvKeys: over.sendEnvKeys ?? [],
  };
}

function sshHost(over: Partial<{
  user: string;
  address: string;
  port: number;
  identityFile: string;
  identityAgent: string;
  identitiesOnly: boolean;
  knownHostsFile: string;
  strictHostKeyChecking: "yes" | "accept-new" | "no" | "off";
  proxyJump: string;
  proxyCommand: string;
  extraOptions: string[];
  serverAliveIntervalSec: number;
  password: string;
  cmEnabled: boolean;
}> = {}): EffectiveHost {
  return {
    name: "web-1",
    address: over.address ?? "web-1.example.com",
    tags: [],
    attrs: {},
    env: {},
    transport: {
      kind: "ssh",
      user: over.user ?? "deploy",
      port: over.port ?? 22,
      auth: over.password !== undefined
        ? { kind: "password", password: over.password }
        : { kind: "key" },
      identityFile: over.identityFile,
      identityAgent: over.identityAgent,
      identitiesOnly: over.identitiesOnly,
      knownHostsFile: over.knownHostsFile,
      strictHostKeyChecking: over.strictHostKeyChecking,
      connectTimeoutSec: 10,
      serverAliveIntervalSec: over.serverAliveIntervalSec,
      proxyJump: over.proxyJump,
      proxyCommand: over.proxyCommand,
      extraOptions: over.extraOptions ?? [],
      controlMaster: {
        enabled: over.cmEnabled ?? true,
        persistSec: 600,
      },
    },
  };
}

function tailscaleHost(over: Partial<{
  user: string;
  address: string;
  sshExtraArgs: string[];
  tailscaleBinary: string;
}> = {}): EffectiveHost {
  return {
    name: "edge-1",
    address: over.address ?? "edge-1",
    tags: [],
    attrs: {},
    env: {},
    transport: {
      kind: "tailscale",
      user: over.user ?? "deploy",
      tailscaleBinary: over.tailscaleBinary,
      sshExtraArgs: over.sshExtraArgs ?? [],
    },
  };
}

// ---------------------------------------------------------------------------
// rsyncQuoteArg
// ---------------------------------------------------------------------------

Deno.test("rsyncQuoteArg: passes through simple values", () => {
  assertEquals(rsyncQuoteArg("ssh"), "ssh");
  assertEquals(rsyncQuoteArg("-o"), "-o");
  assertEquals(rsyncQuoteArg("ConnectTimeout=10"), "ConnectTimeout=10");
  assertEquals(rsyncQuoteArg("-p"), "-p");
  assertEquals(rsyncQuoteArg("22"), "22");
});

Deno.test("rsyncQuoteArg: quotes values containing spaces", () => {
  assertEquals(
    rsyncQuoteArg("ProxyCommand=ssh -i /key -W %h:%p user@jump"),
    "'ProxyCommand=ssh -i /key -W %h:%p user@jump'",
  );
});

Deno.test("rsyncQuoteArg: doubles embedded single quotes", () => {
  assertEquals(
    rsyncQuoteArg("ProxyCommand=ssh -o 'StrictHostKeyChecking=no' user@gw"),
    "'ProxyCommand=ssh -o ''StrictHostKeyChecking=no'' user@gw'",
  );
});

Deno.test("rsyncQuoteArg: quotes values containing double quotes", () => {
  assertEquals(rsyncQuoteArg('say "hello"'), "'say \"hello\"'");
});

Deno.test("rsyncQuoteArg: empty string returns quoted empty", () => {
  assertEquals(rsyncQuoteArg(""), "''");
});

// ---------------------------------------------------------------------------
// applySudo / scriptRemoteCommand
// ---------------------------------------------------------------------------

Deno.test("applySudo: prefixes sudo -n --", () => {
  assertEquals(applySudo("uptime", true), "sudo -n -- uptime");
  assertEquals(applySudo("uptime", false), "uptime");
  assertEquals(applySudo("uptime", undefined), "uptime");
});

Deno.test("applySudo: plain word commands keep the bare sudo -n -- prefix", () => {
  // Nothing in these is interpreted by the remote shell, so sudo already
  // receives the whole command, and sudoers rules scoped to one binary
  // keep matching.
  for (
    const command of [
      "systemctl reload nginx",
      "cat /var/run/foo.pid",
      "sysctl -w net.ipv4.ip_forward=1",
      "journalctl --unit=nginx.service -n 50",
      "chown user@host:group /srv/a,b+c%d",
    ]
  ) {
    assertEquals(applySudo(command, true), `sudo -n -- ${command}`);
  }
});

Deno.test("applySudo: shell syntax is wrapped in sh -c (#2336)", () => {
  const cases: [string, string][] = [
    [
      "systemctl status foo.service; cat /var/run/foo.pid",
      "sudo -n -- sh -c 'systemctl status foo.service; cat /var/run/foo.pid'",
    ],
    ["a && b", "sudo -n -- sh -c 'a && b'"],
    ["a || b", "sudo -n -- sh -c 'a || b'"],
    ["a | b", "sudo -n -- sh -c 'a | b'"],
    ["echo x > /root/f", "sudo -n -- sh -c 'echo x > /root/f'"],
    ["ls /root/*", "sudo -n -- sh -c 'ls /root/*'"],
    ["cat ~/f", "sudo -n -- sh -c 'cat ~/f'"],
    ["echo $HOME", "sudo -n -- sh -c 'echo $HOME'"],
    ["a\nb", "sudo -n -- sh -c 'a\nb'"],
    ["a  b", "sudo -n -- sh -c 'a  b'"],
    [" a", "sudo -n -- sh -c ' a'"],
    // zsh expands a word starting with = to a command path (=ls -> /bin/ls).
    ["echo =ls", "sudo -n -- sh -c 'echo =ls'"],
    ["FOO=1 =cmd", "sudo -n -- sh -c 'FOO=1 =cmd'"],
  ];
  for (const [command, expected] of cases) {
    assertEquals(applySudo(command, true), expected, command);
  }
});

Deno.test("applySudo: single quotes in the command survive the wrap", () => {
  assertEquals(
    applySudo("echo 'hi there'; id", true),
    "sudo -n -- sh -c 'echo '\\''hi there'\\''; id'",
  );
});

Deno.test("applySudo: no sudo leaves shell syntax untouched", () => {
  assertEquals(applySudo("a; b", false), "a; b");
  assertEquals(applySudo("a; b", undefined), "a; b");
});

Deno.test("applySudo: wrapped commands re-export forwarded env keys", () => {
  assertEquals(
    applySudo("rm -rf /var/lib/$APP/$VERSION", true, ["APP", "VERSION"]),
    `sudo -n -- env "APP=$APP" "VERSION=$VERSION" sh -c 'rm -rf /var/lib/$APP/$VERSION'`,
  );
});

Deno.test("applySudo: env keys that are not shell identifiers are skipped", () => {
  assertEquals(
    applySudo("a; echo $OK_1", true, ["BAD-KEY", "1X", "A B", "$(id)", "OK_1"]),
    `sudo -n -- env "OK_1=$OK_1" sh -c 'a; echo $OK_1'`,
  );
  assertEquals(applySudo("a; b", true, ["BAD-KEY"]), "sudo -n -- sh -c 'a; b'");
});

Deno.test("applySudo: keys sudo resets on purpose are not re-exported", () => {
  assertEquals(
    applySudo(
      "a; echo $PATH $HOME $SHELL $IFS $ENV $BASH_ENV $LD_PRELOAD $DYLD_LIBRARY_PATH $APP",
      true,
      [
        "PATH",
        "HOME",
        "SHELL",
        "IFS",
        "ENV",
        "BASH_ENV",
        "LD_PRELOAD",
        "DYLD_LIBRARY_PATH",
        "APP",
      ],
    ),
    `sudo -n -- env "APP=$APP" sh -c 'a; echo $PATH $HOME $SHELL $IFS $ENV $BASH_ENV $LD_PRELOAD $DYLD_LIBRARY_PATH $APP'`,
  );
});

Deno.test("applySudo: only env keys the command references are re-exported", () => {
  // Re-exported values land in sudo's command line (its log, `ps`), so a
  // forwarded secret the command never uses must stay out of it.
  assertEquals(
    applySudo("systemctl restart app && echo $APP", true, [
      "APP",
      "DB_PASSWORD",
    ]),
    `sudo -n -- env "APP=$APP" sh -c 'systemctl restart app && echo $APP'`,
  );
  assertEquals(
    applySudo("a && b", true, ["DB_PASSWORD"]),
    "sudo -n -- sh -c 'a && b'",
  );
  // Reference forms that count, and a longer name that does not.
  for (const form of ["$APP", "${APP}", "${APP:-x}", "${#APP}", "x$APP/y"]) {
    assertEquals(
      applySudo(`a; echo ${form}`, true, ["APP"]),
      `sudo -n -- env "APP=$APP" sh -c 'a; echo ${form}'`,
      form,
    );
  }
  assertEquals(
    applySudo("a; echo $APPX ${APP_DIR}", true, ["APP"]),
    "sudo -n -- sh -c 'a; echo $APPX ${APP_DIR}'",
  );
});

Deno.test("applySudo: plain commands ignore env keys", () => {
  assertEquals(
    applySudo("systemctl reload nginx", true, ["APP"]),
    "sudo -n -- systemctl reload nginx",
  );
  // A program that reads APP from its environment gets no re-export: only
  // sudoers env_keep carries it across env_reset (#2554).
  assertEquals(
    applySudo("printenv APP", true, ["APP"]),
    "sudo -n -- printenv APP",
  );
});

Deno.test("posixQuote: wraps in single quotes and escapes embedded ones", () => {
  assertEquals(posixQuote(""), "''");
  assertEquals(posixQuote("a b"), "'a b'");
  assertEquals(posixQuote("it's"), "'it'\\''s'");
});

// Regression for #2336, exercised through a real shell. sshd and
// `tailscale ssh` both hand the remote command string to the login shell
// with `-c`; a local sh/bash/zsh stands in for it here. The fake `sudo` on
// PATH models `env_reset` — the escalated command starts from an empty
// environment plus ESCALATED=yes — so any statement that escaped the sudo
// invocation prints an empty line instead of "yes", and a forwarded variable
// only survives if applySudo carries it across. `envKeep` models sudoers
// `env_keep`: each listed variable is kept only when it is set, as sudo does.
async function withFakeSudo(
  candidates: string[],
  fn: (
    run: (
      shell: string,
      remote: string,
      env?: Record<string, string>,
      stdin?: string,
    ) => Promise<{ stdout: string; code: number }>,
    shells: string[],
  ) => Promise<void>,
  envKeep: readonly string[] = [],
): Promise<void> {
  const dir = await Deno.makeTempDir({ prefix: "ssh-sudo-2336-" });
  try {
    const kept = envKeep.map((k) => `\${${k}+"${k}=$${k}"} `).join("");
    await Deno.writeTextFile(
      `${dir}/sudo`,
      [
        "#!/bin/sh",
        'while [ "$1" = "-n" ] || [ "$1" = "--" ]; do shift; done',
        `exec /usr/bin/env -i PATH="$PATH" ESCALATED=yes ${kept}"$@"`,
        "",
      ].join("\n"),
    );
    await Deno.chmod(`${dir}/sudo`, 0o755);

    const shells: string[] = [];
    for (const shell of candidates) {
      try {
        await Deno.stat(shell);
        shells.push(shell);
      } catch {
        // Not installed on this runner.
      }
    }

    await fn(async (shell, remote, env = {}, stdin) => {
      const child = new Deno.Command(shell, {
        args: ["-c", remote],
        env: { PATH: `${dir}:/usr/bin:/bin`, ...env },
        clearEnv: true,
        stdin: stdin === undefined ? "null" : "piped",
        stdout: "piped",
        stderr: "piped",
      }).spawn();
      if (stdin !== undefined) {
        const writer = child.stdin.getWriter();
        await writer.write(new TextEncoder().encode(stdin));
        await writer.close();
      }
      const out = await child.output();
      return { stdout: new TextDecoder().decode(out.stdout), code: out.code };
    }, shells);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

const POSIX_SHELLS = [
  "/bin/sh",
  "/bin/bash",
  "/bin/zsh",
  "/bin/dash",
  "/bin/ksh",
];
const CSH_SHELLS = ["/bin/csh", "/bin/tcsh"];

Deno.test("applySudo: every statement runs under sudo in POSIX login shells", async () => {
  await withFakeSudo(POSIX_SHELLS, async (run, shells) => {
    assert(shells.includes("/bin/sh"));
    const probe = "printenv ESCALATED";
    const commands = [
      `${probe}; ${probe}`,
      `${probe} && ${probe}`,
      `${probe} | cat; ${probe}`,
      `${probe} > /dev/stdout; ${probe}`,
      `${probe}\n${probe}`,
    ];
    for (const shell of shells) {
      for (const command of commands) {
        const out = await run(shell, applySudo(command, true));
        const label = `${shell} -c ${JSON.stringify(command)}`;
        assertEquals(out.stdout, "yes\nyes\n", label);
        assertEquals(out.code, 0, label);
      }
    }
  });
});

Deno.test("applySudo: forwarded env reaches the escalated shell despite env_reset", async () => {
  await withFakeSudo(POSIX_SHELLS, async (run, shells) => {
    assert(shells.includes("/bin/sh"));
    // APP stands in for a SendEnv-forwarded variable: it exists only in the
    // unprivileged login shell. UNSET is forwarded by name but not present,
    // so it arrives empty — as the login shell would have expanded it.
    const command = 'printenv ESCALATED; echo "[$APP]" "[$UNSET]"';
    const remote = applySudo(command, true, ["APP", "UNSET"]);
    for (const shell of shells) {
      const out = await run(shell, remote, { APP: "my app's dir" });
      assertEquals(out.stdout, "yes\n[my app's dir] []\n", shell);
      assertEquals(out.code, 0, shell);
    }
  });
});

Deno.test("applySudo: env re-export parses in csh/tcsh login shells", async () => {
  await withFakeSudo(CSH_SHELLS, async (run, shells) => {
    const command = 'printenv ESCALATED; echo "[$APP]"';
    const remote = applySudo(command, true, ["APP"]);
    for (const shell of shells) {
      const out = await run(shell, remote, { APP: "my app" });
      assertEquals(out.stdout, "yes\n[my app]\n", shell);
      assertEquals(out.code, 0, shell);
    }
  });
});

// A script body and a program reading its environment reference no `$APP`
// on the command line, so nothing re-exports a forwarded variable for them:
// it crosses sudo only when sudoers `env_keep` lists it (#2554).
const SCRIPT_PROBE = 'printenv ESCALATED; echo "[$APP]" "[${UNSET-unset}]"\n';

Deno.test("script and plain exec under sudo drop forwarded env without env_keep", async () => {
  await withFakeSudo(POSIX_SHELLS, async (run, shells) => {
    assert(shells.includes("/bin/sh"));
    const env = { APP: "my app's dir" };
    for (const shell of shells) {
      const script = await run(
        shell,
        scriptRemoteCommand("sh", true),
        env,
        SCRIPT_PROBE,
      );
      assertEquals(script.stdout, "yes\n[] [unset]\n", shell);
      const plain = await run(
        shell,
        applySudo("printenv APP", true, ["APP"]),
        env,
      );
      assertEquals(plain.stdout, "", shell);
      assertEquals(plain.code, 1, shell);
    }
  });
});

Deno.test("script and plain exec under sudo keep forwarded env listed in env_keep", async () => {
  await withFakeSudo(POSIX_SHELLS, async (run, shells) => {
    assert(shells.includes("/bin/sh"));
    // UNSET is kept by name but not forwarded, so it stays unset rather
    // than arriving empty — sudo only keeps variables that exist.
    const env = { APP: "my app's dir" };
    for (const shell of shells) {
      const script = await run(
        shell,
        scriptRemoteCommand("sh", true),
        env,
        SCRIPT_PROBE,
      );
      assertEquals(script.stdout, "yes\n[my app's dir] [unset]\n", shell);
      const plain = await run(
        shell,
        applySudo("printenv APP", true, ["APP"]),
        env,
      );
      assertEquals(plain.stdout, "my app's dir\n", shell);
      assertEquals(plain.code, 0, shell);
    }
  }, ["APP", "UNSET"]);
});

Deno.test("scriptRemoteCommand: sh/bash use -s --, python3 uses -", () => {
  assertEquals(scriptRemoteCommand("sh", false), "sh -s --");
  assertEquals(scriptRemoteCommand("bash", false), "bash -s --");
  assertEquals(scriptRemoteCommand("python3", false), "python3 -");
  assertEquals(scriptRemoteCommand("sh", true), "sudo -n -- sh -s --");
  assertEquals(scriptRemoteCommand("bash", true), "sudo -n -- bash -s --");
  assertEquals(scriptRemoteCommand("python3", true), "sudo -n -- python3 -");
});

// ---------------------------------------------------------------------------
// exec argv — ssh key auth
// ---------------------------------------------------------------------------

Deno.test("buildExecArgv: ssh key auth, multiplexed", () => {
  const argv = buildExecArgv(
    sshHost({ identityFile: "/key" }),
    "uptime",
    ctx({ controlPath: "/run/swamp-ssh/awesome/abc.sock" }),
  );
  assertEquals(argv[0], "ssh");
  assert(argv.includes("ControlMaster=auto"));
  assert(argv.includes("ControlPath=/run/swamp-ssh/awesome/abc.sock"));
  assert(argv.includes("ControlPersist=600"));
  assert(argv.includes("ConnectTimeout=10"));
  assert(argv.includes("-i"));
  assert(argv.includes("/key"));
  assert(argv.includes("-p"));
  assert(argv.includes("22"));
  assert(argv.includes("deploy@web-1.example.com"));
  assertEquals(argv[argv.length - 1], "uptime");
  // `--` must guard the destination from option parsing.
  const dashdash = argv.indexOf("--");
  assert(dashdash !== -1 && argv[dashdash + 1] === "deploy@web-1.example.com");
});

Deno.test("buildExecArgv: no ControlPath → no multiplexing options", () => {
  const argv = buildExecArgv(sshHost(), "uptime", ctx());
  assert(!argv.includes("ControlMaster=auto"));
  assert(!argv.some((a) => a.startsWith("ControlPath=")));
});

Deno.test("buildExecArgv: controlMaster disabled suppresses CM even with path", () => {
  const argv = buildExecArgv(
    sshHost({ cmEnabled: false }),
    "uptime",
    ctx({ controlPath: "/x.sock" }),
  );
  assert(!argv.includes("ControlMaster=auto"));
});

Deno.test("buildExecArgv: proxyJump, proxyCommand, extraOptions, knownHosts, strict", () => {
  const argv = buildExecArgv(
    sshHost({
      proxyJump: "deploy@bastion",
      proxyCommand: "aws ssm start-session --target i-abc",
      extraOptions: ["Compression=yes"],
      knownHostsFile: "/known",
      strictHostKeyChecking: "accept-new",
      identityAgent: "~/.1password/agent.sock",
      serverAliveIntervalSec: 30,
    }),
    "uptime",
    ctx(),
  );
  assert(argv.includes("-J"));
  assert(argv.includes("deploy@bastion"));
  assert(argv.includes("ProxyCommand=aws ssm start-session --target i-abc"));
  assert(argv.includes("Compression=yes"));
  assert(argv.includes("UserKnownHostsFile=/known"));
  assert(argv.includes("StrictHostKeyChecking=accept-new"));
  assert(argv.includes("IdentityAgent=~/.1password/agent.sock"));
  assert(argv.includes("ServerAliveInterval=30"));
});

Deno.test("buildExecArgv: identitiesOnly renders yes/no", () => {
  const argv = buildExecArgv(
    sshHost({ identitiesOnly: true }),
    "x",
    ctx(),
  );
  assert(argv.includes("IdentitiesOnly=yes"));
});

Deno.test("buildExecArgv: SendEnv per key", () => {
  const argv = buildExecArgv(
    sshHost(),
    "x",
    ctx({ sendEnvKeys: ["FOO", "BAR"] }),
  );
  assert(argv.includes("SendEnv=FOO"));
  assert(argv.includes("SendEnv=BAR"));
});

Deno.test("buildExecArgv: sudo-wrapped command", () => {
  const argv = buildExecArgv(
    sshHost(),
    applySudo("systemctl reload nginx", true),
    ctx(),
  );
  assertEquals(argv[argv.length - 1], "sudo -n -- systemctl reload nginx");
});

// ---------------------------------------------------------------------------
// exec argv — ssh password auth (sshpass)
// ---------------------------------------------------------------------------

Deno.test("buildExecArgv: password auth wraps in sshpass -e", () => {
  const argv = buildExecArgv(
    sshHost({ password: "hunter2" }),
    "uptime",
    ctx({ controlPath: "/x.sock" }),
  );
  assertEquals(argv[0], "sshpass");
  assertEquals(argv[1], "-e");
  assertEquals(argv[2], "ssh");
});

Deno.test("buildExecArgv: password NEVER appears in argv", () => {
  const argv = buildExecArgv(
    sshHost({ password: "hunter2" }),
    "uptime",
    ctx({ controlPath: "/x.sock" }),
  );
  assert(
    !argv.some((a) => a.includes("hunter2")),
    `password leaked into argv: ${JSON.stringify(argv)}`,
  );
});

// ---------------------------------------------------------------------------
// exec argv — tailscale
// ---------------------------------------------------------------------------

/**
 * The tailscale CLI defines no flags and rejects any before the
 * destination (#2604), so nothing but `<bin> ssh --` may precede it.
 */
function assertNothingBeforeDestination(argv: string[], dest: string): void {
  assertEquals(argv.indexOf(dest), 3);
  assertEquals(argv[1], "ssh");
  assertEquals(argv[2], "--");
}

Deno.test("buildExecArgv: tailscale ssh shape, no ControlPath", () => {
  const argv = buildExecArgv(
    tailscaleHost(),
    "uptime",
    ctx({ controlPath: "/should-not-be-used.sock" }),
  );
  assertEquals(argv, [
    "tailscale",
    "ssh",
    "--",
    "deploy@edge-1",
    "--",
    "uptime",
  ]);
});

Deno.test("buildExecArgv: tailscale forwards env keys via SendEnv after the destination (#2561)", () => {
  const argv = buildExecArgv(
    tailscaleHost(),
    "uptime",
    ctx({ sendEnvKeys: ["APP", "REGION"] }),
  );
  assertEquals(argv, [
    "tailscale",
    "ssh",
    "--",
    "deploy@edge-1",
    "-o",
    "SendEnv=APP",
    "-o",
    "SendEnv=REGION",
    "--",
    "uptime",
  ]);
  assertNothingBeforeDestination(argv, "deploy@edge-1");
});

Deno.test("buildExecArgv: tailscale honors custom binary + extra args after the destination (#2604)", () => {
  const argv = buildExecArgv(
    tailscaleHost({
      tailscaleBinary: "/opt/ts",
      sshExtraArgs: ["-o", "ServerAliveInterval=15"],
    }),
    "uptime",
    ctx({ sendEnvKeys: ["APP"] }),
  );
  assertEquals(argv, [
    "/opt/ts",
    "ssh",
    "--",
    "deploy@edge-1",
    "-o",
    "ServerAliveInterval=15",
    "-o",
    "SendEnv=APP",
    "--",
    "uptime",
  ]);
  assertNothingBeforeDestination(argv, "deploy@edge-1");
});

Deno.test("buildExecArgv: tailscale keeps a dash-leading command after --", () => {
  const argv = buildExecArgv(tailscaleHost(), "-weird", ctx());
  assertEquals(argv.slice(-2), ["--", "-weird"]);
});

Deno.test("buildExecArgv: tailscale host without user uses bare address", () => {
  const argv = buildExecArgv(tailscaleHost({ user: "" }), "uptime", ctx());
  assertNothingBeforeDestination(argv, "edge-1");
});

// ---------------------------------------------------------------------------
// copy argv — scp / rsync / tailscale
// ---------------------------------------------------------------------------

Deno.test("buildCopyArgv: scp to remote, multiplexed", () => {
  const argv = buildCopyArgv(
    sshHost({ identityFile: "/key" }),
    { src: "./nginx.conf", dst: "/etc/nginx/nginx.conf", direction: "to" },
    ctx({ controlPath: "/x.sock" }),
  );
  assertEquals(argv[0], "scp");
  // scp runs sshBinary, the client probeKnownHostsCommand checked.
  assertEquals(argv.slice(1, 3), ["-S", "ssh"]);
  assert(argv.includes("ControlPath=/x.sock"));
  assert(argv.includes("-P")); // scp uses capital P for port
  assertEquals(argv[argv.length - 2], "./nginx.conf");
  assertEquals(
    argv[argv.length - 1],
    "deploy@web-1.example.com:/etc/nginx/nginx.conf",
  );
});

Deno.test("buildCopyArgv: scp from remote reverses endpoints", () => {
  const argv = buildCopyArgv(
    sshHost(),
    { src: "/var/log/app.log", dst: "./app.log", direction: "from" },
    ctx(),
  );
  assertEquals(
    argv[argv.length - 2],
    "deploy@web-1.example.com:/var/log/app.log",
  );
  assertEquals(argv[argv.length - 1], "./app.log");
});

Deno.test("buildCopyArgv: scp recursive flag", () => {
  const argv = buildCopyArgv(
    sshHost(),
    { src: "./dir", dst: "/dir", direction: "to", recursive: true },
    ctx(),
  );
  assert(argv.includes("-r"));
});

Deno.test("buildCopyArgv: rsync over ssh with ControlPath in -e", () => {
  const argv = buildCopyArgv(
    sshHost({ identityFile: "/key", port: 2222 }),
    { src: "./d", dst: "/d", direction: "to", useRsync: true, recursive: true },
    ctx({ controlPath: "/x.sock" }),
  );
  assertEquals(argv[0], "rsync");
  assert(argv.includes("-az"));
  const eIdx = argv.indexOf("-e");
  assert(eIdx !== -1);
  const eArg = argv[eIdx + 1];
  assert(eArg.includes("ControlMaster=auto"));
  assert(eArg.includes("ControlPath=/x.sock"));
  assert(eArg.includes("ControlPersist=600"));
  assert(eArg.includes("ConnectTimeout=10"));
  assert(eArg.includes("-i /key"));
  assert(eArg.includes("-p 2222"));
});

Deno.test("buildCopyArgv: rsync honors proxyCommand, extraOptions, and all transport options", () => {
  const argv = buildCopyArgv(
    sshHost({
      proxyJump: "deploy@bastion",
      proxyCommand: "ssh -i /jump-key -W %h:%p jump@bastion",
      extraOptions: ["Compression=yes", "TCPKeepAlive=yes"],
      knownHostsFile: "/known",
      strictHostKeyChecking: "accept-new",
      identityAgent: "~/.1password/agent.sock",
      identitiesOnly: true,
      serverAliveIntervalSec: 30,
    }),
    { src: "./app", dst: "/opt/app", direction: "to", useRsync: true },
    ctx(),
  );
  assertEquals(argv[0], "rsync");
  const eIdx = argv.indexOf("-e");
  assert(eIdx !== -1);
  const eArg = argv[eIdx + 1];
  assert(
    eArg.includes("ProxyCommand=ssh -i /jump-key -W %h:%p jump@bastion"),
    `ProxyCommand missing from -e: ${eArg}`,
  );
  assert(
    eArg.includes("Compression=yes"),
    `extraOption Compression missing: ${eArg}`,
  );
  assert(
    eArg.includes("TCPKeepAlive=yes"),
    `extraOption TCPKeepAlive missing: ${eArg}`,
  );
  assert(eArg.includes("-J deploy@bastion"), `proxyJump missing: ${eArg}`);
  assert(
    eArg.includes("UserKnownHostsFile=/known"),
    `knownHostsFile missing: ${eArg}`,
  );
  assert(
    eArg.includes("StrictHostKeyChecking=accept-new"),
    `strictHostKeyChecking missing: ${eArg}`,
  );
  assert(
    eArg.includes("IdentityAgent=~/.1password/agent.sock"),
    `identityAgent missing: ${eArg}`,
  );
  assert(
    eArg.includes("IdentitiesOnly=yes"),
    `identitiesOnly missing: ${eArg}`,
  );
  assert(
    eArg.includes("ServerAliveInterval=30"),
    `serverAliveInterval missing: ${eArg}`,
  );
});

Deno.test("buildCopyArgv: rsync quotes -e args with spaces for rsync parser", () => {
  const argv = buildCopyArgv(
    sshHost({
      proxyCommand: "ssh -i /key -W %h:%p jump@bastion",
      extraOptions: ["ProxyCommand=ssh -i /other -W %h:%p user@gw"],
    }),
    { src: "./f", dst: "/f", direction: "to", useRsync: true },
    ctx(),
  );
  const eIdx = argv.indexOf("-e");
  const eArg = argv[eIdx + 1];
  // Values with spaces must be single-quoted so rsync's parser keeps them as
  // one token. rsync splits -e on spaces and respects single/double quotes.
  assert(
    eArg.includes("'ProxyCommand=ssh -i /key -W %h:%p jump@bastion'"),
    `ProxyCommand not quoted in -e: ${eArg}`,
  );
  assert(
    eArg.includes("'ProxyCommand=ssh -i /other -W %h:%p user@gw'"),
    `extraOption ProxyCommand not quoted in -e: ${eArg}`,
  );
});

Deno.test("buildCopyArgv: rsync quotes values containing single quotes by doubling", () => {
  const argv = buildCopyArgv(
    sshHost({
      extraOptions: ["ProxyCommand=ssh -o 'StrictHostKeyChecking=no' user@gw"],
    }),
    { src: "./f", dst: "/f", direction: "to", useRsync: true },
    ctx(),
  );
  const eIdx = argv.indexOf("-e");
  const eArg = argv[eIdx + 1];
  assert(
    eArg.includes("'ProxyCommand=ssh -o ''StrictHostKeyChecking=no'' user@gw'"),
    `Single quotes not doubled in -e: ${eArg}`,
  );
});

Deno.test("buildCopyArgv: tailscale scp via ProxyCommand nc", () => {
  const argv = buildCopyArgv(
    tailscaleHost(),
    { src: "./f", dst: "/f", direction: "to" },
    ctx(),
  );
  assertEquals(argv[0], "scp");
  assert(argv.includes("ProxyCommand=tailscale nc %h %p"));
  assertEquals(argv[argv.length - 1], "deploy@edge-1:/f");
});

Deno.test("buildCopyArgv: password auth wraps scp in sshpass", () => {
  const argv = buildCopyArgv(
    sshHost({ password: "pw" }),
    { src: "a", dst: "b", direction: "to" },
    ctx(),
  );
  assertEquals(argv[0], "sshpass");
  assert(!argv.some((a) => a.includes("pw")));
});

// ---------------------------------------------------------------------------
// spawnEnv / sendEnvKeys / forwardedEnv
// ---------------------------------------------------------------------------

Deno.test("spawnEnv: password auth sets SSHPASS, not forwarded", () => {
  const env = spawnEnv(sshHost({ password: "hunter2" }), { FOO: "bar" });
  assertEquals(env.SSHPASS, "hunter2");
  assertEquals(env.FOO, "bar");
});

Deno.test("spawnEnv: key auth has no SSHPASS", () => {
  const env = spawnEnv(sshHost(), { FOO: "bar" });
  assertEquals(env.SSHPASS, undefined);
});

Deno.test("sendEnvKeys: never includes SSHPASS", () => {
  const host = sshHost({ password: "x" });
  host.env = { APP_ENV: "prod" };
  const keys = sendEnvKeys(host, { EXTRA: "1" });
  assert(keys.includes("APP_ENV"));
  assert(keys.includes("EXTRA"));
  assert(!keys.includes("SSHPASS"));
});

Deno.test("sendEnvKeys: drops keys that would be SendEnv wildcards", () => {
  const host = sshHost();
  host.env = { APP: "1", "AWS_*": "", "A?B": "" };
  assertEquals(sendEnvKeys(host, { "*": "x", _OK: "1", "has-dash": "1" }), [
    "APP",
    "_OK",
  ]);
});

Deno.test("forwardedEnv: method env wins over host env", () => {
  const host = sshHost();
  host.env = { K: "host" };
  assertEquals(forwardedEnv(host, { K: "method" }).K, "method");
});

// ---------------------------------------------------------------------------
// Host-key options, argv exec, atomic copy (swamp-club #3581)
// ---------------------------------------------------------------------------

const PINNED_KEY = `ssh-ed25519 ${btoa("pinned-host-key")}`;

/** An EffectiveHost built through the real schema + merge path. */
function hostFrom(transport: Record<string, unknown>): EffectiveHost {
  const g = GlobalArgsSchema.parse({
    name: "f",
    transport: { kind: "ssh", ...transport },
    hosts: [{ name: "h", address: "10.0.0.1" }],
  });
  return effectiveHosts(g)[0];
}

function optValues(argv: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < argv.length - 1; i++) {
    if (argv[i] === "-o") out.push(argv[i + 1]);
  }
  return out;
}

const HOST_KEY_ARGV = {
  strict: true,
  knownHostsFile: "/tmp/kh",
  alias: "swamp-0123456789abcdef",
  neutraliseKnownHostsCommand: true,
};

Deno.test("hostKeyOpts: pinned emits the full per-call option set", () => {
  const h = hostFrom({ hostKeys: [PINNED_KEY] });
  const opts = optValues(
    buildExecArgv(h, "true", { ...ctx(), hostKey: HOST_KEY_ARGV }),
  );
  for (
    const o of [
      "StrictHostKeyChecking=yes",
      "UserKnownHostsFile=/tmp/kh",
      "GlobalKnownHostsFile=/dev/null",
      "UpdateHostKeys=no",
      "CheckHostIP=no",
      "HostKeyAlias=swamp-0123456789abcdef",
      "VerifyHostKeyDNS=no",
      "KnownHostsCommand=none",
    ]
  ) {
    assert(opts.includes(o), `missing ${o} in ${JSON.stringify(opts)}`);
  }
});

Deno.test("hostKeyOpts: KnownHostsCommand=none only when the client knows the keyword", () => {
  for (const t of [{ hostKeys: [PINNED_KEY] }, { hostKeyPolicy: "tofu" }]) {
    const old = optValues(
      buildExecArgv(hostFrom(t), "true", {
        ...ctx(),
        hostKey: { ...HOST_KEY_ARGV, neutraliseKnownHostsCommand: false },
      }),
    );
    // A pre-8.5 client would refuse the whole command over the keyword.
    assert(
      !old.some((o) => /^KnownHostsCommand=/i.test(o)),
      JSON.stringify(old),
    );
    assert(old.includes("VerifyHostKeyDNS=no"));
    const current = optValues(
      buildExecArgv(hostFrom(t), "true", {
        ...ctx(),
        hostKey: HOST_KEY_ARGV,
      }),
    );
    assert(current.includes("KnownHostsCommand=none"));
  }
});

Deno.test({
  name:
    "hostKeyOpts: the real ssh drops a KnownHostsCommand from its ssh_config (ssh -G, no connection)",
  fn: async () => {
    try {
      await new Deno.Command("ssh", { args: ["-V"], stderr: "null" }).output();
    } catch (err) {
      if (err instanceof Deno.errors.NotFound) return; // no ssh on this runner
      throw err;
    }
    // A real ssh must give a conclusive answer: a throw here is a probe bug.
    const supported = await probeKnownHostsCommand("ssh");
    if (!supported) return; // pre-8.5: the keyword cannot be configured at all
    const dir = await Deno.makeTempDir({ prefix: "swamp-ssh-khc-" });
    try {
      const config = `${dir}/config`;
      await Deno.writeTextFile(
        config,
        "Host *\n  KnownHostsCommand /bin/echo %H ssh-ed25519 AAAAnotpinned\n",
      );
      const effective = async (extra: string[]) => {
        const out = await new Deno.Command("ssh", {
          args: ["-F", config, "-G", ...extra, "10.0.0.1"],
          stdin: "null",
          stdout: "piped",
          stderr: "piped",
        }).output();
        assertEquals(out.code, 0, new TextDecoder().decode(out.stderr));
        return new TextDecoder().decode(out.stdout).toLowerCase();
      };
      // The reproduction from the issue: without the option the runner's
      // command is in force.
      assertStringIncludes(await effective([]), "knownhostscommand /bin/echo");
      const opts = hostKeyOpts(
        hostFrom({ hostKeys: [PINNED_KEY] }).transport as never,
        { ...HOST_KEY_ARGV, knownHostsFile: `${dir}/kh` },
      );
      assert(!(await effective(opts)).includes("knownhostscommand"));
    } finally {
      await Deno.remove(dir, { recursive: true });
    }
  },
});

Deno.test("hostKeyOpts: KnownHostsCommand=none reaches scp and rsync too", () => {
  const h = hostFrom({ hostKeys: [PINNED_KEY] });
  const spec = { direction: "to", src: "/a", dst: "/b" } as const;
  const scp = buildCopyArgv(h, spec, {
    ...ctx(),
    hostKey: HOST_KEY_ARGV,
  });
  assert(optValues(scp).includes("KnownHostsCommand=none"));
  const custom = buildCopyArgv(h, spec, {
    ...ctx(),
    binaries: { ...BINARIES, ssh: "/opt/openssh-9/bin/ssh" },
    hostKey: HOST_KEY_ARGV,
  });
  assertEquals(custom.slice(1, 3), ["-S", "/opt/openssh-9/bin/ssh"]);
  const rsync = buildCopyArgv(h, { ...spec, useRsync: true }, {
    ...ctx(),
    hostKey: HOST_KEY_ARGV,
  });
  const e = rsync[rsync.indexOf("-e") + 1];
  assert(e.includes("KnownHostsCommand=none"), e);
});

Deno.test("hostKeyOpts: tofu first contact uses accept-new on the per-call file", () => {
  const h = hostFrom({ hostKeyPolicy: "tofu" });
  const opts = optValues(
    buildExecArgv(h, "true", {
      ...ctx(),
      hostKey: { ...HOST_KEY_ARGV, strict: false },
    }),
  );
  assert(opts.includes("StrictHostKeyChecking=accept-new"));
  assert(opts.includes("UserKnownHostsFile=/tmp/kh"));
});

Deno.test("hostKeyOpts: pinned/tofu refuse to build without a per-call file", () => {
  for (const t of [{ hostKeys: [PINNED_KEY] }, { hostKeyPolicy: "tofu" }]) {
    assertThrows(
      () => buildExecArgv(hostFrom(t), "true", ctx()),
      Error,
      "per-call known_hosts",
    );
  }
});

Deno.test("hostKeyOpts: accept-new and insecure policies", () => {
  assertEquals(
    hostKeyOpts(
      hostFrom({ hostKeyPolicy: "accept-new", knownHostsFile: "/kh" })
        .transport as never,
      undefined,
    ),
    [
      "-o",
      "StrictHostKeyChecking=accept-new",
      "-o",
      "UserKnownHostsFile=/kh",
    ],
  );
  assertEquals(
    hostKeyOpts(
      hostFrom({ hostKeyPolicy: "insecure" }).transport as never,
      undefined,
    ),
    [
      "-o",
      "StrictHostKeyChecking=no",
      "-o",
      "UserKnownHostsFile=/dev/null",
    ],
  );
});

Deno.test("hostKeyOpts: legacy fields emitted exactly as before", () => {
  assertEquals(
    hostKeyOpts(
      hostFrom({ strictHostKeyChecking: "yes", knownHostsFile: "/kh" })
        .transport as never,
      undefined,
    ),
    ["-o", "StrictHostKeyChecking=yes", "-o", "UserKnownHostsFile=/kh"],
  );
  assertEquals(hostKeyOpts(hostFrom({}).transport as never, undefined), []);
});

Deno.test("hostKeyOpts: precede extraOptions so they cannot loosen the policy", () => {
  const h = hostFrom({
    hostKeys: [PINNED_KEY],
    extraOptions: ["StrictHostKeyChecking=no"],
  });
  const opts = optValues(
    buildExecArgv(h, "true", { ...ctx(), hostKey: HOST_KEY_ARGV }),
  );
  // ssh keeps the first value it sees for an option.
  assert(
    opts.indexOf("StrictHostKeyChecking=yes") <
      opts.indexOf("StrictHostKeyChecking=no"),
  );
});

Deno.test("hostKeyOpts: scp and rsync carry the policy too", () => {
  const h = hostFrom({ hostKeys: [PINNED_KEY] });
  const actx = { ...ctx(), hostKey: HOST_KEY_ARGV };
  const scp = buildCopyArgv(h, { src: "a", dst: "b", direction: "to" }, actx);
  assert(optValues(scp).includes("HostKeyAlias=swamp-0123456789abcdef"));
  const rsync = buildCopyArgv(h, {
    src: "a",
    dst: "b",
    direction: "to",
    useRsync: true,
  }, actx);
  const e = rsync[rsync.indexOf("-e") + 1];
  assert(e.includes("HostKeyAlias=swamp-0123456789abcdef"), e);
});

Deno.test("noMultiplex: forces a fresh connection", () => {
  const opts = optValues(
    buildExecArgv(hostFrom({}), "true", {
      ...ctx({ controlPath: "/tmp/cp.sock" }),
      noMultiplex: true,
    }),
  );
  assert(opts.includes("ControlMaster=no"));
  assert(opts.includes("ControlPath=none"));
  assert(!opts.includes("ControlPath=/tmp/cp.sock"));
});

Deno.test("argvRemoteCommand: quotes every element", () => {
  assertEquals(
    argvRemoteCommand(
      ["printf", "%s\\n", "it's", "", "-n", "$HOME", "a b"],
      false,
    ),
    `'printf' '%s\\n' 'it'\\''s' '' '-n' '$HOME' 'a b'`,
  );
});

Deno.test("argvRemoteCommand: sudo prefixes the quoted vector without sh -c", () => {
  assertEquals(
    argvRemoteCommand(["systemctl", "restart", "nginx"], true),
    "sudo -n -- 'systemctl' 'restart' 'nginx'",
  );
});

Deno.test("argvRemoteCommand: a real shell passes each element literally", async () => {
  const cmd = argvRemoteCommand(
    ["printf", "[%s]", "a b", "$HOME", "*", "x;y"],
    false,
  );
  const out = await new Deno.Command("sh", { args: ["-c", cmd] }).output();
  assertEquals(new TextDecoder().decode(out.stdout), "[a b][$HOME][*][x;y]");
});

Deno.test("stagingPath: hidden sibling of dst", () => {
  assertEquals(
    stagingPath("/etc/app/app.conf", "t0k"),
    "/etc/app/.app.conf.swamp-t0k",
  );
  assertEquals(stagingPath("app.conf", "t0k"), ".app.conf.swamp-t0k");
});

/** Run the finalize script under a real sh, with `umask` set first if given. */
async function runFinalize(
  f: Parameters<typeof atomicFinalizeCommand>[0],
  umask?: string,
): Promise<{ code: number; stderr: string }> {
  const cmd = atomicFinalizeCommand(f);
  const out = await new Deno.Command("sh", {
    args: ["-c", umask === undefined ? cmd : `umask ${umask}; ${cmd}`],
    stderr: "piped",
  }).output();
  return { code: out.code, stderr: new TextDecoder().decode(out.stderr) };
}

async function sha256Hex(text: string): Promise<string> {
  const d = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(d)).map((b) =>
    b.toString(16).padStart(2, "0")
  )
    .join("");
}

Deno.test("atomicFinalizeCommand: chmods, verifies and renames into place", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const staging = `${dir}/.it's here.swamp-x`;
    const dst = `${dir}/it's here`;
    await Deno.writeTextFile(staging, "payload");
    const r = await runFinalize({
      staging,
      dst,
      mode: "0640",
      sha256: await sha256Hex("payload"),
    });
    assertEquals(r.code, 0, r.stderr);
    assertEquals(await Deno.readTextFile(dst), "payload");
    assertEquals((await Deno.stat(dst)).mode! & 0o777, 0o640);
    await assertRejects(() => Deno.stat(staging));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("atomicFinalizeCommand: sha256 mismatch fails and removes staging", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const staging = `${dir}/.f.swamp-x`;
    await Deno.writeTextFile(staging, "tampered");
    await Deno.writeTextFile(`${dir}/f`, "original");
    const r = await runFinalize({
      staging,
      dst: `${dir}/f`,
      sha256: await sha256Hex("payload"),
    });
    assertEquals(r.code, 3);
    assert(r.stderr.includes("sha256 mismatch"), r.stderr);
    assertEquals(await Deno.readTextFile(`${dir}/f`), "original");
    await assertRejects(() => Deno.stat(staging));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("atomicFinalizeCommand: refuses a directory at dst", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const staging = `${dir}/.d.swamp-x`;
    await Deno.writeTextFile(staging, "payload");
    await Deno.mkdir(`${dir}/d`);
    const r = await runFinalize({ staging, dst: `${dir}/d` });
    assertEquals(r.code, 4);
    assert(r.stderr.includes("is a directory"), r.stderr);
    // Nothing was moved into the directory.
    assertEquals([...Deno.readDirSync(`${dir}/d`)].length, 0);
    await assertRejects(() => Deno.stat(staging));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("atomicCleanupCommand: quotes the staging path", () => {
  assertEquals(
    atomicCleanupCommand("/a/.b c.swamp-x"),
    "rm -f -- '/a/.b c.swamp-x'",
  );
});

Deno.test("atomicFinalizeCommand: keeps an existing dst's mode when mode is not given", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const staging = `${dir}/.f.swamp-x`;
    const dst = `${dir}/f`;
    await Deno.writeTextFile(dst, "old");
    await Deno.chmod(dst, 0o640);
    await Deno.writeTextFile(staging, "new");
    await Deno.chmod(staging, 0o600);
    const r = await runFinalize({ staging, dst, defaultMode: "644" }, "077");
    assertEquals(r.code, 0, r.stderr);
    assertEquals(await Deno.readTextFile(dst), "new");
    assertEquals((await Deno.stat(dst)).mode! & 0o777, 0o640);
    // Same owner, so keeping it needs no privilege and prints no warning.
    assert(!r.stderr.includes("warning"), r.stderr);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

/** Finalize a new dst from `defaultMode` under `umask`; returns its mode. */
async function newDstMode(defaultMode: string, umask: string): Promise<number> {
  const dir = await Deno.makeTempDir();
  try {
    const staging = `${dir}/.f.swamp-x`;
    await Deno.writeTextFile(staging, "new");
    await Deno.chmod(staging, 0o600);
    const r = await runFinalize(
      { staging, dst: `${dir}/f`, defaultMode },
      umask,
    );
    assertEquals(r.code, 0, r.stderr);
    return (await Deno.stat(`${dir}/f`)).mode! & 0o7777;
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

Deno.test("atomicFinalizeCommand: a new dst gets the default (source) mode", async () => {
  assertEquals(await newDstMode("644", "022"), 0o644);
});

Deno.test("atomicFinalizeCommand: a new dst gets the remote umask applied, like scp", async () => {
  assertEquals(await newDstMode("664", "027"), 0o640);
});

Deno.test("atomicFinalizeCommand: a new dst drops setuid/setgid/sticky from the source mode", async () => {
  assertEquals(await newDstMode("4755", "027"), 0o750);
  assertEquals(await newDstMode("3777", "022"), 0o755);
});

Deno.test("atomicFinalizeCommand: an explicit mode is applied exactly, setuid included", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const staging = `${dir}/.f.swamp-x`;
    await Deno.writeTextFile(staging, "new");
    const r = await runFinalize(
      { staging, dst: `${dir}/f`, mode: "4755", defaultMode: "644" },
      "077",
    );
    assertEquals(r.code, 0, r.stderr);
    assertEquals((await Deno.stat(`${dir}/f`)).mode! & 0o7777, 0o4755);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("atomicFinalizeCommand: refuses a symlink at dst", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const staging = `${dir}/.l.swamp-x`;
    await Deno.writeTextFile(`${dir}/target`, "original");
    await Deno.symlink(`${dir}/target`, `${dir}/l`);
    await Deno.writeTextFile(staging, "new");
    const r = await runFinalize({ staging, dst: `${dir}/l` });
    assertEquals(r.code, 5);
    assert(r.stderr.includes("is a symlink"), r.stderr);
    assert((await Deno.lstat(`${dir}/l`)).isSymlink, "link untouched");
    assertEquals(await Deno.readTextFile(`${dir}/target`), "original");
    await assertRejects(() => Deno.stat(staging));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("atomicPrepareCommand: creates an empty 0600 file and refuses an existing one", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const staging = `${dir}/.it's.swamp-x`;
    const sh = (cmd: string) =>
      new Deno.Command("sh", { args: ["-c", cmd], stderr: "piped" }).output();
    assertEquals((await sh(atomicPrepareCommand(staging))).code, 0);
    const st = await Deno.stat(staging);
    assertEquals(st.size, 0);
    assertEquals(st.mode! & 0o777, 0o600);
    await Deno.writeTextFile(staging, "someone else's");
    assert((await sh(atomicPrepareCommand(staging))).code !== 0);
    assertEquals(await Deno.readTextFile(staging), "someone else's");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});
