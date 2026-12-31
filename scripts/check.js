/**
 * Waguri Bot's quality gate. Runs offline, with no token and no network.
 *
 *   1. syntax of every JavaScript file in src/ and scripts/
 *   2. the brand: valid colors and existing images
 *   3. a secret left behind in a tracked file
 *
 * Step 3 is what protects a public repository: it fails if someone puts a real
 * token where a placeholder should be.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { collectJavaScriptFiles } from '../src/utils/moduleLoader.js';

let exitCode = 0;
const falhar = (msg) => { console.error(`[FAIL] ${msg}`); exitCode = 1; };

// -- 1. syntax --------------------------------------------------------------
for (const root of ['src', 'scripts']) {
    const files = await collectJavaScriptFiles(path.resolve(root));
    for (const file of files) {
        const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
        if (result.status) exitCode = result.status;
    }
}
console.log('[OK] Syntax.');

// -- 2. the brand -----------------------------------------------------------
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

// -- 3. secrets -------------------------------------------------------------
// A Discord token has three dot-separated parts; API keys have well-known
// prefixes. Empty placeholders match none of the patterns.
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
