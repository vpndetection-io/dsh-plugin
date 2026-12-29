#!/bin/bash

# The packed plugin in a real DeepSeek Harness, from npm, in a container: installed with `dsh plugin add` as the README says, then
# booted twice in the web profile. scripts/observer.mjs, which runs beside it, reads what it did there.
#
#   bash scripts/e2e.sh
#
# Signed out, Harness has to offer the sign-in, on VPNDetection's own page. With a key, it has to connect and list the tools: any
# text is a key as far as that, so none is needed. About two minutes, most of it npm's.
#
# DSH is the release the README names. Harness leaves its dependencies open, and one of them can be half published on a given day,
# so AS_OF installs them as npm had them then.

set -euo pipefail

DSH="0.4.0-rc.1"
AS_OF="2026-12-27T12:00:00Z"
# Harness runs it to install a plugin.
PNPM="12.12.1"
NODE_IMAGE="${NODE_IMAGE:-node:24.22.3-bookworm}"
TOOLS="lookup_ip lookup_ips check_file list_rows lookup_provider my_entitlement list_databases database_metadata database_checksum list_downloads"

cd "$(dirname "$0")/.."
work="$(mktemp -d /tmp/dsh-e2e.XXXXXX)"
trap 'rm -rf "$work" 2> /dev/null || docker run --rm -v "${work}:/box" "$NODE_IMAGE" sh -c "rm -rf /box/* /box/.[a-z]*" && rm -rf "$work"' EXIT
mkdir "${work}/plugin"
cp -r cordis.patch.yml icon.svg locale skills src package.json README.md LICENSE CHANGELOG.md scripts/observer.mjs "${work}/plugin/"
cat > "${work}/run.sh" <<'RUN'
set -euo pipefail
cd "$(dirname "$0")"
box="$PWD"
export npm_config_update_notifier=false PATH="${box}/node_modules/.bin:${PATH}"
packed="$(npm pack --silent ./plugin)"
echo '{"name":"box","private":true}' > package.json
npm install --silent --no-audit --no-fund --before="$AS_OF" "@deepseek-ai/dsh@${DSH}" "pnpm@${PNPM}"
export DSH_HOME="${box}/out"
npm_config_before="$AS_OF" dsh plugin --profile web add "${box}/${packed}" > added 2>&1 || { tail -40 added >&2; exit 1; }
cp plugin/observer.mjs out/profiles/web/
printf -- '- insert:\n    - id: observer\n      name: ./observer.mjs\n' > out/profiles/web/observer.yml
printf -- '- id: vpndetection\n  config:\n    auth: key\n' > out/profiles/web/key.yml
cp -r out key
function boot() {
    local at="${box}/$1/profiles/web"
    shift
    DSH_HOME="${at%/profiles/web}" timeout 90 dsh web --patch "${at}/observer.yml" "$@" --no-open --port 0
}
boot out > out.log 2>&1 &
VPNDETECTION_API_KEY=not-a-real-key boot key --patch "${box}/key/profiles/web/key.yml" > key.log 2>&1 &
wait
for name in out key ; do
    sed -n 's/^OBSERVED //p' "${name}.log" > "${name}.json"
    [ -s "${name}.json" ] || { tail -40 "${name}.log" >&2; exit 1; }
done
RUN
versions=(-e "DSH=${DSH}" -e "AS_OF=${AS_OF}" -e "PNPM=${PNPM}")
# outside-run where there is one: it keeps a container away from what the machine holds.
if command -v outside-run > /dev/null ; then
    in=(outside-run "${versions[@]}" "$NODE_IMAGE" "$work" --)
else
    in=(docker run --rm "${versions[@]}" -v "${work}:/box" -w /box "$NODE_IMAGE")
fi
"${in[@]}" bash run.sh

node - "$work" "$TOOLS" <<'CHECK'
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const [, , work, tools] = process.argv;
const read = (name) => JSON.parse(readFileSync(`${work}/${name}.json`, 'utf8'));
const [out, key] = [read('out'), read('key')];
for (const seen of [out, key]) {
    assert.equal(seen.error, undefined, seen.error);
    assert.deepEqual(seen.skills.map(({ name }) => name).sort(), readdirSync('skills').sort());
    assert.ok(seen.loaded.every((length) => length > 500), 'a skill has no text');
    assert.match(seen.prompt, /come from the VPNDetection plugin/);
    // Harness shows the model 500 characters of each.
    assert.ok(seen.skills.every(({ description }) => /Use when .*?\./.test(description.slice(0, 500))), 'a skill doesn\'t say when to use it');
}
assert.match(out.prompt, /connect it on the VPNDetection plugin page/);
assert.match(key.prompt, /set VPNDETECTION_API_KEY/);
// A key is only refused at the first lookup, and the skills then say to sign in again, which a key has no page for.
assert.match(key.prompt, /unauthorized.*wrong or revoked/);
assert.equal(out.status.state, 'waiting-authorization', JSON.stringify(out.status));
const page = new URL(out.authorization.authorizationUrl);
assert.equal(`${page.origin}${page.pathname}`, 'https://api.vpndetection.io/oauth/authorize');
assert.equal(page.searchParams.get('resource'), 'https://mcp.vpndetection.io/mcp');
assert.equal(page.searchParams.get('code_challenge_method'), 'S256');
assert.equal(key.status.state, 'connected', JSON.stringify(key.status));
assert.equal(key.status.toolCount, tools.split(' ').length);
console.log(`e2e: ok, ${key.status.toolCount} tools, ${key.skills.length} skills, sign-in at ${page.origin}`);
CHECK
