import { SlashCommandBuilder } from 'discord.js';
import { createEmbed } from '../utils/embedBuilder.js';

export const data = new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check latency and response time');

export async function execute(interaction) {
    const t0 = Date.now();
    await interaction.deferReply();
    const roundTrip = Date.now() - t0;

    const embed = createEmbed({
        title: 'Latency',
        fields: [
            { name: 'Round Trip', value: `\`${roundTrip}ms\``, inline: true },
            { name: 'WebSocket',   value: `\`${interaction.client.ws.ping}ms\``, inline: true },
        ],
    });

    await interaction.editReply({ embeds: [embed] });
}
