# Contributing

Thanks for the interest. The project is small and the bar is low.

## Running it locally

```bash
git clone https://github.com/mariathdev/WaguriBot.git
cd WaguriBot
npm install
cp .env.example .env    # fill in DISCORD_TOKEN, DISCORD_CLIENT_ID, DISCORD_GUILD_ID
docker compose up -d    # Lavalink, if you're touching music
npm run deploy          # registers the commands on your test server
npm start
```

You need your own Discord application to test with. It's free:
https://discord.com/developers/applications

## Before opening the PR

```bash
npm run check
```

Validates syntax and the brand, and sweeps tracked files for secrets. CI runs
the same command, so what passes here passes there.

## What gets a PR accepted quickly

- **One subject per PR.** A fix and a refactor together are hard to review.
- **Commit message in the imperative**, in English, like the ones already
  there: `Add pagination to queue command`.
- **No credentials**, not in an example, not in a test, not in a screenshot.
- **A new brand goes through `src/config/brand.js`.** If you had to write
  "Waguri Bot" inside a command, there's probably a better way — the goal is for a
  fork to change the brand in a single file.

## Style

The code follows what's already there: ESM, 4 spaces, no omitted optional
semicolons. There's no linter configured; imitate the neighboring file.

The messages the bot shows to users are in English. The documentation is in
English.
