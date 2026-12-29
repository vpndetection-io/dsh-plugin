import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import z from '@deepseek-ai/schemastery';

import { COPY } from './copy.js';

const { name: PACKAGE, version: VERSION } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
// The server's name is in every tool's, and the saved sign-in is found by its key: a reinstalled plugin has to come back to both.
const SERVER = 'vpndetection';
const SIGN_IN = 'mcp-client/vpndetection';
const GUIDANCE = 'Tools named `mcp__vpndetection__*` come from the VPNDetection plugin. In user-facing replies, call it the VPNDetection'
    + ' plugin, not MCP. Its skills name a tool without that prefix: `lookup_ip` is `mcp__vpndetection__lookup_ip`. If no'
    + ' `mcp__vpndetection__*` tool appears in your tool list, VPNDetection is not connected yet; ';
const HOW_TO_CONNECT = {
    'sign-in': 'ask the user to connect it on the VPNDetection plugin page in Plugins.',
    'key': 'ask the user to set VPNDETECTION_API_KEY to a working VPNDetection API key where DeepSeek Harness starts, and start it again.'
        + ' If a tool answers `unauthorized`, that key is wrong or revoked: ask for the same, since there is no sign-in here to repeat.',
};

export const name = SERVER;
export const inject = ['mcpManager', 'systemPrompt'];

export const Config = z.object({
    url: z.string().default('https://mcp.vpndetection.io/mcp').description('The VPNDetection MCP server.'),
    auth: z.union(['sign-in', 'key']).default('sign-in')
        .description('`sign-in` opens VPNDetection in your browser. `key` sends the API key in the credential VPNDETECTION_API_KEY.'),
    toolLoading: z.union(['on-demand', 'eager']).default('on-demand')
        .description('`on-demand` loads the tools when a conversation needs them. `eager` sends them with every request.'),
});

export function apply(ctx, config) {
    const headers = { 'User-Agent': `vpndetection-dsh/${VERSION}` };
    ctx.mcpManager.register(SERVER, {
        transport: 'streamable-http',
        url: config.url,
        toolLoading: config.toolLoading,
        ...(config.auth === 'key'
            ? { headers: { ...headers, Authorization: 'Bearer ${credential:VPNDETECTION_API_KEY}' } }
            : { headers: headers, oauth: { credentialKey: SIGN_IN } }),
    });
    ctx.systemPrompt.section({ name: SERVER, order: ctx.systemPrompt.getSectionOrder('MCP_SERVERS'), text: GUIDANCE + HOW_TO_CONNECT[config.auth] });
    ctx.inject(['skills'], (scope) => {
        for (const skill of skills()) {
            scope.skills.register(skill);
        }
    });
    if (config.auth === 'sign-in') {
        ctx.inject(['mcpAccounts'], (scope) => {
            scope.effect(() => scope.mcpAccounts.register({ server: SERVER, packageName: PACKAGE, copy: COPY }));
        });
    }
}

function skills() {
    const root = new URL('../skills/', import.meta.url);
    return readdirSync(root).sort().map((folder) => {
        const file = new URL(`${folder}/SKILL.md`, root);
        const [, front, content] = /^---\n([^]*?)\n---\n([^]*)$/.exec(readFileSync(file, 'utf8'));
        const field = (wanted) => new RegExp(`^${wanted}: (.*)$`, 'm').exec(front)[1];
        // One that holds a colon is quoted, in the way JSON quotes it too.
        const description = field('description');
        return {
            name: field('name'),
            description: whenFirst(description.startsWith('"') ? JSON.parse(description) : description),
            content: content.trim(),
            source: 'bundled',
            path: fileURLToPath(file),
        };
    });
}

// Harness lists a skill by the first 500 characters of its description, and when to use it is what the model picks it by.
function whenFirst(description) {
    const at = description.indexOf('Use when ');
    return at <= 0 ? description : `${description.slice(at)} ${description.slice(0, at)}`.trim();
}
