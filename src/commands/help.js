import { SlashCommandBuilder } from 'discord.js';
import { createEmbed } from '../utils/embedBuilder.js';

export const data = new SlashCommandBuilder()
    .setName('help')
    .setDescription('List all available commands');

const groups = [
    ['Music', ['play', 'queue', 'pause', 'resume', 'skip', 'stop', 'disconnect']],
    ['Tabletop', ['roll', 'initiative', 'end']],
];

export async function execute(interaction) {
    const remaining = new Set(interaction.client.commands.keys());
    const sections = [];
    function section(label, names) {
        const commands = names.filter(name => remaining.delete(name));
        if (commands.length) {
            sections.push(`**${label}**\n${commands.map(name => `\`/${name}\``).join('  ')}`);
        }
    }

    for (const [label, names] of groups) section(label, names);
    section('Utilities', [...remaining].sort());
    sections.push('Desenvolvido por [waguri.dev](https://waguri.dev/)');

    const embed = createEmbed({
        title: 'Commands',
        description: sections.join('\n\n'),
    });
    await interaction.reply({ embeds: [embed] });
}
