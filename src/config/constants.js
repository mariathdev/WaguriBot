import { CORES, NOME } from './brand.js';

/**
 * Cores dos embeds. Vêm da marca (`brand.js`), que por sua vez aceita
 * sobreposição por ambiente — trocar de cliente não passa por aqui.
 */
export const Colors = CORES;

export const Bot = {
    VERSION:     '2.0.0',
    FOOTER_TEXT: NOME,
};

export const Loop = {
    HEALTH_INTERVAL_MS:     60_000,
    MAX_RECONNECT_ATTEMPTS: 5,
};

export const Dice = {
    MAX_DICE:  100,
    MAX_SIDES: 1000,
};

export const Music = {
    MAX_QUEUE:    200,
    PAGE_SIZE:    10,
};
