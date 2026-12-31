import assert from 'node:assert/strict';
import test from 'node:test';
import { execute } from '../src/commands/help.js';
Object.assign(process.env, { DISCORD_TOKEN: "offline", DISCORD_CLIENT_ID: "1", DISCORD_GUILD_ID: "2" });
const { loadCommands } = await import("../src/handlers/commandHandler.js");

async function help(client) {
    let message;
    await execute({ client, reply: ({ embeds }) => { message = embeds[0].toJSON(); } });
    return message.description;
}

test('help shows every loaded command once and ends with the credit', async () => {
    const client = {};
    await loadCommands(client);
    const text = await help(client);
    assert.ok(client.commands.has('play'));
    assert.deepEqual([...text.matchAll(/`\/([\w-]+)`/g)].map(m => m[1]).sort(), [...client.commands.keys()].sort());
    assert.ok(text.endsWith('[waguri.dev](https://waguri.dev/)'));
});

test('empty sections disappear and extensions remain discoverable', async () => {
    const text = await help({ commands: new Map([['custom', {}]]) });
    assert.doesNotMatch(text, /Music|Tabletop/);
    assert.match(text, /\/custom/);
});
