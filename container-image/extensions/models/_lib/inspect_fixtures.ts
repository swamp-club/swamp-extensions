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
 * Inspect fixtures for tests, trimmed from real runtime output: Docker
 * 29.0.1, Podman 5.6.1, and Apple Containers 1.1.0, each started with
 * `--read-only`, a 256 MiB memory limit, a CPU limit, a bind mount, and a
 * secret environment variable. The Podman image reference is replaced with
 * a neutral one. The Docker and Podman bind mounts are
 * read-only (`-v src:/data:ro`); the Apple Containers one is writable
 * (`-v src:/data`), so its mount has `options: []`. A read-only Apple bind
 * mount reports `options: ["ro"]`, which the inspect tests build from this
 * fixture. The environment, command, and labels are kept so tests can prove
 * they never reach a result.
 *
 * @module
 */

/** The environment value every fixture carries and no result may contain. */
export const FIXTURE_SECRET = "hunter2";

export const DOCKER_RUNNING = {
  "Id": "10252ab211fcb8da7fbb5af9608d335540b62ec39143a8e2e3e87e0ac42fb88d",
  "Name": "/swamp-4451-fixture",
  "State": {
    "Status": "running",
    "Running": true,
    "ExitCode": 0,
    "StartedAt": "2026-11-29T15:11:10.810117631Z",
  },
  "Config": {
    "Image": "denoland/deno:2.9.7",
    "Env": [
      "SECRET_TOKEN=hunter2",
      "PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
      "DENO_USE_CGROUPS=1",
      "DENO_DIR=/deno-dir/",
      "DENO_INSTALL_ROOT=/usr/local",
      "DENO_VERSION=2.9.7",
    ],
    "Cmd": [
      "sleep",
      "30",
    ],
    "Labels": {
      "org.opencontainers.image.description": "Deno Docker image (Debian)",
      "org.opencontainers.image.licenses": "MIT",
      "org.opencontainers.image.source":
        "https://github.com/denoland/deno_docker",
      "org.opencontainers.image.title": "Deno",
      "org.opencontainers.image.url": "https://github.com/denoland/deno_docker",
      "org.opencontainers.image.version": "2.9.7",
      "team": "x",
    },
  },
  "Args": [
    "--",
    "docker-entrypoint.sh",
    "sleep",
    "30",
  ],
  "HostConfig": {
    "NetworkMode": "none",
    "ReadonlyRootfs": true,
    "Privileged": false,
    "AutoRemove": false,
    "Memory": 268435456,
    "NanoCpus": 1500000000,
  },
  "NetworkSettings": {
    "Networks": {
      "none": {},
    },
  },
  "Mounts": [
    {
      "Type": "bind",
      "Source": "/srv/restore",
      "Destination": "/data",
      "Mode": "ro",
      "RW": false,
      "Propagation": "rprivate",
    },
  ],
};

export const DOCKER_CREATED = {
  "Id": "10252ab211fcb8da7fbb5af9608d335540b62ec39143a8e2e3e87e0ac42fb88d",
  "Name": "/swamp-4451-fixture",
  "State": {
    "Status": "created",
    "Running": false,
    "ExitCode": 0,
    "StartedAt": "0001-01-01T00:00:00Z",
  },
  "Config": {
    "Image": "denoland/deno:2.9.7",
    "Env": [
      "SECRET_TOKEN=hunter2",
      "PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
      "DENO_USE_CGROUPS=1",
      "DENO_DIR=/deno-dir/",
      "DENO_INSTALL_ROOT=/usr/local",
      "DENO_VERSION=2.9.7",
    ],
    "Cmd": [
      "sleep",
      "30",
    ],
    "Labels": {
      "org.opencontainers.image.description": "Deno Docker image (Debian)",
      "org.opencontainers.image.licenses": "MIT",
      "org.opencontainers.image.source":
        "https://github.com/denoland/deno_docker",
      "org.opencontainers.image.title": "Deno",
      "org.opencontainers.image.url": "https://github.com/denoland/deno_docker",
      "org.opencontainers.image.version": "2.9.7",
      "team": "x",
    },
  },
  "Args": [
    "--",
    "docker-entrypoint.sh",
    "sleep",
    "30",
  ],
  "HostConfig": {
    "NetworkMode": "none",
    "ReadonlyRootfs": true,
    "Privileged": false,
    "AutoRemove": false,
    "Memory": 268435456,
    "NanoCpus": 1500000000,
  },
  "NetworkSettings": {
    "Networks": {
      "none": {},
    },
  },
  "Mounts": [
    {
      "Type": "bind",
      "Source": "/srv/restore",
      "Destination": "/data",
      "Mode": "ro",
      "RW": false,
      "Propagation": "rprivate",
    },
  ],
};

export const PODMAN_RUNNING = {
  "Id": "27edb6c8c8bc1ae4ff2fc8b89c4584d18e007610305511c15286a9266f3774cf",
  "Name": "swamp-4451-fixture",
  "State": {
    "Status": "running",
    "Running": true,
    "ExitCode": 0,
    "StartedAt": "2026-11-29T15:12:05.179311123Z",
  },
  "Config": {
    "Image": "registry.example:5050/myapp:v1",
    "Env": [
      "container=podman",
      "PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
      "SECRET_TOKEN=hunter2",
      "HOME=/root",
      "HOSTNAME=27edb6c8c8bc",
    ],
    "Cmd": [
      "sleep",
      "30",
    ],
    "Labels": {
      "io.buildah.version": "1.41.5",
    },
  },
  "Args": [
    "30",
  ],
  "HostConfig": {
    "NetworkMode": "none",
    "ReadonlyRootfs": true,
    "Privileged": false,
    "AutoRemove": false,
    "Memory": 268435456,
    "NanoCpus": 1500000000,
  },
  "NetworkSettings": {
    "Networks": {
      "none": {},
    },
  },
  "Mounts": [
    {
      "Type": "bind",
      "Source": "/tmp",
      "Destination": "/data",
      "Driver": "",
      "Mode": "",
      "Options": [
        "nosuid",
        "nodev",
        "rbind",
      ],
      "RW": false,
      "Propagation": "rprivate",
    },
  ],
};

export const APPLE_RUNNING = {
  "id": "swamp-4451-fixture",
  "configuration": {
    "id": "swamp-4451-fixture",
    "image": {
      "reference": "docker.io/library/alpine:3.20",
    },
    "initProcess": {
      "arguments": [
        "60",
      ],
      "environment": [
        "SECRET_TOKEN=hunter2",
        "PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
      ],
      "executable": "sleep",
    },
    "labels": {},
    "mounts": [
      {
        "destination": "/data",
        "options": [],
        "source": "/srv/restore",
        "type": {
          "virtiofs": {},
        },
      },
    ],
    "networks": [
      {
        "network": "default",
        "options": {
          "hostname": "swamp-4451-fixture",
          "mtu": 1280,
        },
      },
    ],
    "readOnly": true,
    "resources": {
      "cpuOverhead": 1,
      "cpus": 2,
      "memoryInBytes": 268435456,
    },
  },
  "status": {
    "state": "running",
  },
};

export const APPLE_CREATED = {
  "id": "swamp-4451-fixture",
  "configuration": {
    "id": "swamp-4451-fixture",
    "image": {
      "reference": "docker.io/library/alpine:3.20",
    },
    "initProcess": {
      "arguments": [
        "60",
      ],
      "environment": [
        "SECRET_TOKEN=hunter2",
        "PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
      ],
      "executable": "sleep",
    },
    "labels": {},
    "mounts": [
      {
        "destination": "/data",
        "options": [],
        "source": "/srv/restore",
        "type": {
          "virtiofs": {},
        },
      },
    ],
    "networks": [
      {
        "network": "default",
        "options": {
          "hostname": "swamp-4451-fixture",
          "mtu": 1280,
        },
      },
    ],
    "readOnly": true,
    "resources": {
      "cpuOverhead": 1,
      "cpus": 2,
      "memoryInBytes": 268435456,
    },
  },
  "status": {
    "state": "stopped",
  },
};
