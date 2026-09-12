import { EmbedBuilder } from 'discord.js';
import { Colors, Bot } from '../config/constants.js';

export function createEmbed(opts = {}) {
    const embed = new EmbedBuilder()
        .setColor(opts.color ?? Colors.BRAND)
        .setFooter({ text: opts.footer ?? Bot.FOOTER_TEXT })
        .setTimestamp();

    if (opts.title)       embed.setTitle(opts.title);
    if (opts.description) embed.setDescription(opts.description);
    if (opts.thumbnail)   embed.setThumbnail(opts.thumbnail);
    if (opts.fields?.length) embed.addFields(opts.fields);

    return embed;
}

export function successEmbed(opts = {}) {
    return createEmbed({ ...opts, color: Colors.SUCCESS, title: opts.title ?? 'Success' });
}

export function warningEmbed(opts = {}) {
    return createEmbed({ ...opts, color: Colors.WARNING, title: opts.title ?? 'Warning' });
}

export function errorEmbed(opts = {}) {
    return createEmbed({
        ...opts,
        color: Colors.ERROR,
        title: opts.title ?? 'Error',
        description: opts.description ?? 'An unexpected error occurred.',
    });
}
