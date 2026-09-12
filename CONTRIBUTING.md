# Contribuir

Obrigado pelo interesse. O projeto é pequeno e a barreira é baixa.

## Rodar localmente

```bash
git clone https://github.com/nerdresolve/NerdBot.git
cd NerdBot
npm install
cp .env.example .env    # preencha DISCORD_TOKEN, DISCORD_CLIENT_ID, DISCORD_GUILD_ID
docker compose up -d    # Lavalink, se for mexer em música
npm run deploy          # registra os comandos no seu servidor de teste
npm start
```

Você precisa de uma aplicação Discord própria para testar. É grátis:
https://discord.com/developers/applications

## Antes de abrir o PR

```bash
npm run check
```

Valida sintaxe, a marca e varre segredo em arquivo versionado. O CI roda o
mesmo comando, então o que passa aqui passa lá.

## O que ajuda a aceitar rápido

- **Um assunto por PR.** Correção e refatoração juntas são difíceis de revisar.
- **Mensagem de commit no imperativo**, em inglês, como as que já existem:
  `Add pagination to queue command`.
- **Nada de credencial**, nem em exemplo, nem em teste, nem em captura de tela.
- **Marca nova passa por `src/config/brand.js`.** Se precisou escrever
  "NerdBot" dentro de um comando, provavelmente há um jeito melhor — o objetivo
  é que um fork troque a marca num arquivo só.

## Estilo

O código segue o que já está lá: ESM, 4 espaços, sem ponto e vírgula opcional
omitido. Não há linter configurado; imite o arquivo vizinho.

As mensagens que o bot mostra ao usuário são em inglês. A documentação é em
português.
