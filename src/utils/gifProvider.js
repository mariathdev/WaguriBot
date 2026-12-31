import { env } from '../config/environment.js';
import { NOME } from '../config/brand.js';
import { logger } from './logger.js';

/** A marca vira um identificador estável para a API: "Waguri Bot" -> "waguri-bot". */
const CUSTOMER_ID = NOME.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'bot';

export async function fetchGif(query) {
    if (!env.gifKey) return null;
    try {
        const url = `https://api.klipy.com/api/v1/${env.gifKey}/gifs/search`
            + `?q=${encodeURIComponent(query)}`
            + `&customer_id=${encodeURIComponent(CUSTOMER_ID)}`
            + '&per_page=10&format_filter=gif';
        const res  = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        const gifs = data?.data?.data ?? [];
        if (!gifs.length) return null;
        const randomGif = gifs[Math.floor(Math.random() * gifs.length)];
        return randomGif?.file?.md?.gif?.url ?? null;
    } catch (err) {
        // A chave viaja no caminho da URL; nunca deixe a mensagem de erro vazá-la no log.
        const safe = err.message.replaceAll(env.gifKey, '***');
        logger.warn('GifProvider', `Failed to fetch GIF for "${query}": ${safe}`);
        return null;
    }
}
