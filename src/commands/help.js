import { SlashCommandBuilder } from 'discord.js';
import { createEmbed } from '../utils/embedBuilder.js';
import { Colors, Bot } from '../config/constants.js';

export const data = new SlashCommandBuilder()
    .setName('help')
    .setDescription('List all available commands');

export async function execute(interaction) {
    const fields = [...interaction.client.commands.values()]
        .sort((left, right) => left.data.name.localeCompare(right.data.name))
        .map((cmd) => ({
        name:   `/${cmd.data.name}`,
        value:  cmd.data.description || 'No description.',
        inline: false,
    }));

    const embed = createEmbed({
        title: `${Bot.FOOTER_TEXT} -- Commands`,
        description: 'Available slash commands in this server.\n\nDesenvolvido por [waguri.dev](https://waguri.dev/)',
        color: Colors.BRAND,
        fields,
    });

    await interaction.reply({ embeds: [embed] });
}
