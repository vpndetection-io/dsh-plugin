# [<img src="https://s3.vpndetection.io/vpndetection-public/brand/mark.svg" alt="VPNDetection" height="28"/>](https://vpndetection.io/?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin) VPNDetection Plugin for DeepSeek Harness

[![npm](https://img.shields.io/npm/v/@vpndetection/dsh-plugin)](https://www.npmjs.com/package/@vpndetection/dsh-plugin)
[![license](https://img.shields.io/github/license/vpndetection-io/dsh-plugin)](LICENSE)

The official [VPNDetection](https://vpndetection.io/?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin) plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness).

Paste an address into a conversation and ask what the visitor hides behind: a VPN, Tor, a proxy, a privacy relay, a server, or nothing. It works on a whole log or sign-up export too, and each answer stays next to the line it came from.

![The VPNDetection plugin's page in DeepSeek Harness](https://raw.githubusercontent.com/vpndetection-io/dsh-plugin/main/assets/plugin-page.png)

## Getting Started

Harness installs plugins with [pnpm](https://pnpm.io), so you'll need that first. This adds ours to the `web` profile:

```console
dsh plugin --profile web add @vpndetection/dsh-plugin
```

Start Harness again, open **Plugins**, pick **VPNDetection** and press **Connect VPNDetection**. Your browser opens our site, where you sign in and choose the API key Harness should use. If you're new, you can make an account there, with no card. The key stays with us: our MCP server uses it for you, and Harness never sees it.

### With a key instead

The sign-in finishes in a browser on the machine that runs Harness, so it can't work when yours is on a server. Give it a [key from the console](https://app.vpndetection.io/api/keys?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin) there. Set `VPNDETECTION_API_KEY` in the environment Harness starts in, and `auth` to `key` in the plugin's settings or in the profile's `cordis.patch.yml`:

```yaml
- id: vpndetection
  config:
    auth: key
```

## Try it

- "Is 45.83.91.1 a VPN?"
- "Which addresses in access.log are Tor nodes, and what did they ask for?"
- "Go through signups.csv and say what each person's address hides behind."
- "What does the Tor IP database have in it, and how big is it?"

With a free key, Harness can tell a VPN, a Tor node and a privacy relay, and the country and network an address belongs to. It checks ten addresses at a time. A [paid plan](https://vpndetection.io/pricing?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin) takes the whole list, names the VPN and tells servers and bots too, and a paid plan that includes them tells proxies. Where your key doesn't cover something, the skills have Harness say it wasn't checked, and never that the address is clean.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `auth` | `sign-in` | `sign-in` opens VPNDetection in your browser. `key` sends the key in `VPNDETECTION_API_KEY`. |
| `toolLoading` | `on-demand` | `on-demand` loads the tools once a conversation needs them. `eager` sends them with every request. |
| `url` | `https://mcp.vpndetection.io/mcp` | Our MCP server. |

## What's in it

- Our MCP server at `https://mcp.vpndetection.io/mcp`, with ten tools that only read: `lookup_ip`, `lookup_ips`, `check_file`, `list_rows`, `lookup_provider`, `my_entitlement`, `list_databases`, `database_metadata`, `database_checksum` and `list_downloads`.
- Four skills that tell Harness how to use them:
  - `vpndetection-check-ips` checks one address or a list.
  - `vpndetection-review-traffic` goes through an export or a log and keeps each answer next to its record.
  - `vpndetection-database-files` answers which databases you hold, how big they are, whether your copy is intact and why a download failed.
  - `vpndetection-analyze-database` explains a database's columns and sample rows, and works on a copy you downloaded.

## What it sends

We get the addresses, VPN names and database IDs you ask about, and the user agent beside an address when there is one. They go to `https://mcp.vpndetection.io/mcp`, which looks them up with your key and logs each request against it, as it does any API call.

If Harness checks a file with `check_file`, the whole file goes there, with whatever else is in it. We delete it as soon as it's read, and the checked copy within two days.

The model you run Harness on gets the answers and any file you ask it to go through, so leave out the columns it doesn't need. Our privacy policy is at [vpndetection.io/privacy](https://vpndetection.io/privacy?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin), and questions go to support@vpndetection.io.

DeepSeek calls Harness a developer preview and warns that it still changes. This plugin is tested on 0.4.0-rc.1, and if a newer one breaks it, please [open an issue](https://github.com/vpndetection-io/dsh-plugin/issues).

## Other Libraries

There are official VPNDetection client libraries available for many languages including PHP, Python, Go, Java, Ruby, and many popular frameworks such as Django, Rails, and Laravel. See our GitHub at https://github.com/vpndetection-io for more.

## About VPNDetection

VPN Detection API: Accurate anonymity detection identifying VPNs, residential proxies, hosting servers, Tor nodes, CDNs, relays and more.

[<picture><source media="(prefers-color-scheme: dark)" srcset="https://s3.vpndetection.io/vpndetection-public/brand/logo-dark.svg"><img src="https://s3.vpndetection.io/vpndetection-public/brand/logo.svg" alt="VPNDetection" height="40"/></picture>](https://vpndetection.io/?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin)

## License

This project is licensed under the [MIT License](LICENSE).
