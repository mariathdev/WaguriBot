/**
 * =============================================================================
 * A MARCA DO BOT — o arquivo que um fork edita primeiro.
 * =============================================================================
 *
 * Este é o único lugar do código que nomeia e colore o bot. Trocar os valores
 * abaixo e substituir duas imagens deixa o bot inteiro com a sua marca, sem
 * procurar string solta em comando ou embed.
 *
 * Tudo aqui pode ser sobreposto por variável de ambiente, sem editar arquivo:
 * é o que permite rodar a MESMA imagem para clientes diferentes, cada um com
 * o seu `.env`. O arquivo é o padrão; o ambiente vence.
 *
 * -----------------------------------------------------------------------------
 * COMO TROCAR A MARCA
 * -----------------------------------------------------------------------------
 *
 * 1. Edite `NOME` e `CORES` abaixo — ou defina `BRAND_NAME` e `BRAND_COLOR`
 *    no `.env`, que é o caminho recomendado para um cliente novo.
 *
 * 2. Substitua os dois arquivos em `assets/`, mantendo os nomes:
 *
 *      assets/logo.webp     o símbolo, usado como thumbnail dos embeds
 *      assets/banner.webp   a arte larga do README
 *
 *    Prefere outros nomes? Troque também os caminhos em `ARQUIVOS`.
 *
 * 3. `npm run check` — valida que as cores são hexadecimais válidos e que os
 *    arquivos referenciados existem.
 *
 * Depois disso, `grep -ri nerdresolve src/` deve achar apenas este arquivo.
 */

/** Lê uma cor do ambiente, aceitando `#7C3AED` ou `7C3AED`. */
function corDoAmbiente(chave, padrao) {
    const bruto = process.env[chave]?.trim();
    if (!bruto) return padrao;

    const hex = bruto.replace(/^#/, '');
    if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
        console.warn(`[WARN] ${chave}="${bruto}" is not a 6-digit hex color. Using the default.`);
        return padrao;
    }
    return Number.parseInt(hex, 16);
}

/** Nome do bot. Aparece no rodapé de todo embed e no /help. */
export const NOME = process.env.BRAND_NAME?.trim() || 'NerdBot';

/** Endereço do projeto. Usado no /help e no /status. */
export const SITE = process.env.BRAND_URL?.trim() || 'https://nerdresolve.com';

/**
 * As quatro cores dos embeds, em hexadecimal.
 *
 * `BRAND` é a cor da marca e responde pela maioria das respostas. As outras
 * três são semânticas: sucesso, aviso e erro. Mantêm significado em qualquer
 * marca, por isso só `BRAND` costuma mudar de cliente para cliente.
 */
export const CORES = Object.freeze({
    /** Violeta NerdResolve (--violet-500). A identidade padrão. */
    BRAND:   corDoAmbiente('BRAND_COLOR', 0x7C3AED),
    /** Verde de confirmação. */
    SUCCESS: corDoAmbiente('BRAND_COLOR_SUCCESS', 0x22C55E),
    /** Âmbar de atenção. */
    WARNING: corDoAmbiente('BRAND_COLOR_WARNING', 0xF59E0B),
    /** Vermelho de falha. */
    ERROR:   corDoAmbiente('BRAND_COLOR_ERROR', 0xEF4444),
});

/** Onde as imagens da marca moram, a partir da raiz do projeto. */
export const ARQUIVOS = Object.freeze({
    /** O símbolo, usado como thumbnail dos embeds. */
    logo:   process.env.BRAND_LOGO?.trim() || 'assets/logo.webp',
    /** A arte larga do README. */
    banner: process.env.BRAND_BANNER?.trim() || 'assets/banner.webp',
});
