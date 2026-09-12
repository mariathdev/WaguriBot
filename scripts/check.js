/**
 * Portão de qualidade do NerdBot. Roda offline, sem token e sem rede.
 *
 *   1. sintaxe de todo JavaScript em src/ e scripts/
 *   2. a marca: cores válidas e imagens existentes
 *   3. segredo esquecido em arquivo versionado
 *
 * O passo 3 é o que protege um repositório público: ele falha se alguém
 * colocar um token real onde deveria haver um placeholder.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { collectJavaScriptFiles } from '../src/utils/moduleLoader.js';

let exitCode = 0;
const falhar = (msg) => { console.error(`[FAIL] ${msg}`); exitCode = 1; };

// -- 1. sintaxe -------------------------------------------------------------
for (const root of ['src', 'scripts']) {
    const files = await collectJavaScriptFiles(path.resolve(root));
    for (const file of files) {
        const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
        if (result.status) exitCode = result.status;
    }
}
console.log('[OK] Syntax.');

// -- 2. a marca -------------------------------------------------------------
const { CORES, ARQUIVOS, NOME } = await import('../src/config/brand.js');

for (const [nome, valor] of Object.entries(CORES)) {
    if (!Number.isInteger(valor) || valor < 0 || valor > 0xFFFFFF) {
        falhar(`Brand color ${nome} is not a valid 24-bit color: ${valor}`);
    }
}
for (const [nome, caminho] of Object.entries(ARQUIVOS)) {
    if (!existsSync(path.resolve(caminho))) {
        falhar(`Brand asset ${nome} not found: ${caminho}`);
    }
}
if (!NOME.trim()) falhar('Brand name is empty.');
if (!exitCode) console.log(`[OK] Brand "${NOME}".`);

// -- 3. segredos ------------------------------------------------------------
// Um token do Discord tem três partes separadas por ponto; as chaves de API
// têm prefixos conhecidos. Placeholders vazios não casam com nenhum padrão.
const PADROES = [
    [/[MNO][A-Za-z\d_-]{23,27}\.[A-Za-z\d_-]{6}\.[A-Za-z\d_-]{27,}/, 'Discord bot token'],
    [/mfa\.[A-Za-z\d_-]{80,}/,        'Discord MFA token'],
    [/\bsk-[A-Za-z\d]{20,}/,          'OpenAI-style API key'],
    [/\bAIza[\w-]{35}\b/,             'Google API key'],
    [/\bgh[pousr]_[A-Za-z\d]{36}\b/,  'GitHub token'],
    [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, 'private key'],
];

const versionados = spawnSync('git', ['ls-files'], { encoding: 'utf8' });
const arquivos = versionados.status === 0
    ? versionados.stdout.split('\n').filter(Boolean)
    : [];

for (const arquivo of arquivos) {
    if (/\.(webp|png|jpe?g|ico|svg|lock)$/i.test(arquivo)) continue;
    if (arquivo === 'package-lock.json' || arquivo === 'scripts/check.js') continue;

    let conteudo;
    try { conteudo = readFileSync(arquivo, 'utf8'); } catch { continue; }

    for (const [padrao, rotulo] of PADROES) {
        if (padrao.test(conteudo)) falhar(`Possible ${rotulo} committed in ${arquivo}`);
    }
}
if (!exitCode) console.log(`[OK] No secrets in ${arquivos.length} tracked files.`);

process.exit(exitCode);
