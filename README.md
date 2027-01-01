# NervesHub documentation

The source for the NervesHub and NervesCloud documentation site. It covers connecting devices, shipping firmware, managing a fleet, the `nh` CLI, the HTTP and device APIs, and hosting NervesHub yourself.

[NervesHub](https://github.com/nerves-hub/nerves_hub_web) is an open-source firmware update and device management platform. [NervesCloud](https://nervescloud.com) is the hosted version.

The site is built with [Mintlify](https://mintlify.com/docs). Pages are MDX files, and `docs.json` holds the navigation, theme and redirects.

## Preview your changes

Install the [Mintlify CLI](https://www.npmjs.com/package/mint):

```bash
npm i -g mint
```

Run it from the root of this repository, where `docs.json` is:

```bash
mint dev
```

The preview is at `http://localhost:3000`. If it does not start, run `mint update` to get the latest CLI.

Before you open a pull request, check for broken links:

```bash
mint broken-links
```

## Where things are

| Path | What it covers |
| --- | --- |
| `index.mdx`, `introduction.mdx`, `quickstart.mdx`, `architecture.mdx`, `terminology.mdx` | Getting started |
| `guides/` | Step-by-step guides for a device and a fleet |
| `setup/` | Products, devices, firmware and deployment groups |
| `auth/`, `connection/` | How devices authenticate and stay connected |
| `updates/`, `deployments/` | Firmware formats, updates, releases and rollouts |
| `concepts/` | Firmware signing, PKI and deployment workflows |
| `extensions/` | Health, geo, logging and the other device extensions |
| `management/` | Running a fleet: devices, health, insights and notifications |
| `access/` | Roles, two-factor authentication and the audit log |
| `outbound/` | Webhooks, chat integrations, the event stream and CI/CD |
| `hosting/` | Running your own instance |
| `integrations/` | Device clients: Nerves, AtomVM, Linux and Yocto |
| `cli/` | The `nh` CLI |
| `api/`, `device-api/` | The HTTP API and the device WebSocket API |

The HTTP API's endpoint pages are generated from NervesHub's OpenAPI spec, so change those in [`nerves_hub_web`](https://github.com/nerves-hub/nerves_hub_web).

## Contribute

1. Create a branch and make your change. [AGENTS.md](AGENTS.md) has the style rules.
2. Add a new page to `docs.json`, or it will not appear in the navigation.
3. If you move or rename a page, add a redirect from its old path in `docs.json`.
4. Say which NervesHub or client version a feature needs. If it is not in a tagged release yet, say that.
5. Open a pull request against `main`.

Changes merged to `main` are published automatically.

## Get help

Report a mistake in the docs as an [issue](https://github.com/nerves-hub/docs/issues). For help with NervesHub, join us on [Discord](https://discord.gg/Xb4pedSDy9).
