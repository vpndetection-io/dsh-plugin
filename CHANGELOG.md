# Changelog

What each release changed for you, newest first. Each line is a commit's summary, linked to its full description and diff.

## 1.0.5 - 2027-01-02

### Fixes

- `vpndetection-check-ips` and `vpndetection-review-traffic` say a bot's operator, and whether it's verified, come with a paid plan that includes bot details ([`4fd726c`](https://github.com/vpndetection-io/dsh-plugin/commit/4fd726c8bc079b8b8bbbab86433d072567ef1cf0))
- `vpndetection-review-traffic` says which other details need a paid plan that includes them, such as an ISP proxy's confidence and the company that uses an address, and that the relay and Tor details, the reverse DNS name and the RPKI status come with any key ([`4fd726c`](https://github.com/vpndetection-io/dsh-plugin/commit/4fd726c8bc079b8b8bbbab86433d072567ef1cf0))

## 1.0.4 - 2027-01-01

### Fixes

- `vpndetection-check-ips` and `vpndetection-review-traffic` call a count of privacy relays partial only where flagged addresses were left out of the list ([`bbcbcc2`](https://github.com/vpndetection-io/dsh-plugin/commit/bbcbcc290e05d228cff1aa823e62d260f2f9123b))
- `vpndetection-review-traffic` asks for a row for every address on its first call where a list is longer than 250, and counts relays without looking the list up again, so your addresses aren't counted against your quota twice ([`bbcbcc2`](https://github.com/vpndetection-io/dsh-plugin/commit/bbcbcc290e05d228cff1aa823e62d260f2f9123b))
- `vpndetection-review-traffic` reads whether a DNS server looks names up for anybody from the full result of an address, since a list's rows don't say ([`bbcbcc2`](https://github.com/vpndetection-io/dsh-plugin/commit/bbcbcc290e05d228cff1aa823e62d260f2f9123b))
- `vpndetection-database-files` says what publishing a changed copy of an Open database, or something built on it, asks of you: the same license, and a note of what you changed ([`bbcbcc2`](https://github.com/vpndetection-io/dsh-plugin/commit/bbcbcc290e05d228cff1aa823e62d260f2f9123b))

## 1.0.3 - 2026-12-31

### Fixes

- `vpndetection-check-ips` asks for a row for every address on its first call where a list is longer than 250, so its addresses aren't counted against your quota twice ([`878b4a5`](https://github.com/vpndetection-io/dsh-plugin/commit/878b4a5d89c3b62204f028c577b4f3f1a5d40742))
- `vpndetection-check-ips` and `vpndetection-review-traffic` say when a count of relays is partial ([`878b4a5`](https://github.com/vpndetection-io/dsh-plugin/commit/878b4a5d89c3b62204f028c577b4f3f1a5d40742))
- `vpndetection-review-traffic` calls a DNS server an open one only where it looks names up for anybody ([`878b4a5`](https://github.com/vpndetection-io/dsh-plugin/commit/878b4a5d89c3b62204f028c577b4f3f1a5d40742))
- `vpndetection-database-files` says what sharing an Open database asks of you: the name, the license and a link to each ([`878b4a5`](https://github.com/vpndetection-io/dsh-plugin/commit/878b4a5d89c3b62204f028c577b4f3f1a5d40742))

## 1.0.2 - 2026-12-30

### Fixes

- Skills: say how many of a hosting or proxy count are privacy relays, and that a null `hard_limit` never stops answers ([`bfcef56`](https://github.com/vpndetection-io/dsh-plugin/commit/bfcef56bd72788d50961f9d81c4a74ad56a7c7c6))
- database-files: read `starts` before calling a license expired, since one can be yet to begin ([`bfcef56`](https://github.com/vpndetection-io/dsh-plugin/commit/bfcef56bd72788d50961f9d81c4a74ad56a7c7c6))

## 1.0.1 - 2026-12-30

### Fixes

- Publish to npm as this repository's own workflow, with no stored token ([`7599f6c`](https://github.com/vpndetection-io/dsh-plugin/commit/7599f6ce6393987e1ed99660d857f262920f38df))

## 1.0.0 - 2026-12-29

### Features

- Look up what an IP address hides behind from DeepSeek Harness ([`91c902f`](https://github.com/vpndetection-io/dsh-plugin/commit/91c902fedec5c786e19a62f98c3d206e73b134a4))
