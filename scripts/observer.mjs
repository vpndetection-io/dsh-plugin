// Boots beside the plugin in a real Harness, reads what the plugin put there, prints it as one line of JSON and ends the process.
export const name = 'vpndetection-observer';
export const inject = ['mcpManager', 'mcpAccounts', 'skills', 'systemPrompt'];

export function apply(ctx) {
    void observe(ctx).catch((err) => ({ error: String(err?.stack ?? err) })).then((seen) => {
        process.stdout.write(`\nOBSERVED ${JSON.stringify(seen)}\n`, () => process.exit(0));
    });
}

async function observe(ctx) {
    const server = () => ctx.mcpManager.list().find((entry) => entry.name === 'vpndetection');
    const settled = ['connected', 'waiting-authorization', 'waiting-credentials', 'failed'];
    await until(() => settled.includes(server()?.status.state));
    const seen = { status: server().status, skills: [], prompt: '' };
    await until(async () => {
        seen.skills = (await ctx.skills.list()).filter((skill) => skill.name.startsWith('vpndetection-'))
            .map(({ name, description, source }) => ({ name: name, description: description, source: source }));
        return seen.skills.length > 0;
    });
    seen.loaded = await Promise.all(seen.skills.map(async ({ name }) => (await ctx.skills.get(name))?.content.length ?? 0));
    seen.prompt = JSON.stringify(await ctx.systemPrompt.assemble());
    if (server().status.state === 'waiting-authorization') {
        await ctx.mcpManager.startAuthorization('vpndetection');
        await until(() => server().authorization?.authorizationUrl !== undefined || server().authorization?.phase === 'failed');
        seen.authorization = server().authorization;
        await ctx.mcpManager.cancelAuthorization('vpndetection', server().authorization.id);
    }
    return seen;
}

async function until(done) {
    for (let tries = 0; tries < 300; tries += 1) {
        if (await done()) {
            return;
        }
        await new Promise((resolve) => {
            setTimeout(resolve, 100);
        });
    }
    throw new Error('nothing after 30 seconds');
}
