# Política de segurança

## Reportar uma vulnerabilidade

Escreva para **contact@nerdresolve.com**. Não abra issue pública para falha de
segurança: a issue é visível para todo mundo antes de existir correção.

Responda o que puder sobre o que aconteceu, como reproduzir e qual o impacto.
Retornamos o contato em até 5 dias úteis.

## Segredos

Este repositório não contém credencial nenhuma, e `npm run check` falha o build
se alguém commitar uma. O que é segredo mora no `.env`, que o `.gitignore`
ignora; `.env.example` traz só os nomes das variáveis, todos vazios.

Se você expôs um token por engano:

1. **Revogue primeiro.** Em Discord Developer Portal → Bot → Reset Token.
   Enquanto o token vive, quem o tem controla o bot; remover o commit não basta,
   porque o GitHub guarda o objeto e bots varrem commits públicos em segundos.
2. Depois limpe o histórico (`git filter-repo`) e force o push.

## Escopo

O bot pede as permissões mínimas para tocar áudio e responder comandos. Se
encontrar algo que exija permissão além disso, é falha — nos conte.
