<h1 align="center">
  <img src="docs/images/banner.svg" width="100%" alt="Waguri Bot">
</h1>

<p align="center"><strong>Music, dice and turn order for Discord game nights.</strong></p>

<p align="center">
  <a href="#getting-started">Getting started</a> ·
  <a href="#commands">Commands</a> ·
  <a href="#appearance">Appearance</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#development">Development</a>
</p>

Join a voice channel, queue a track with `/play` and open the encounter with `/initiative`.
Players can roll `2d6+3` without leaving the conversation. Use `/help` to see the commands loaded on your server.

[![Music, tabletop and utility commands returned by the local help handler](docs/screenshots/example.png)](docs/screenshots/example.png)

<sub>Local rendering of the help response. Discord controls the final layout.</sub>

<details>
<summary>Follow a turn</summary>

Start with the Discord command and follow the session as the group advances through the initiative order.

[Initiative command](src/commands/dice/initiative.js) · [Session state](src/dice/initiativeSession.js)

</details>

## Getting started

| You need | Where to start |
| --- | --- |
| Node.js 18+ | Install dependencies with npm. |
| A Discord application | [Create an application](https://discord.com/developers/applications) and invite the bot to your server. |
| Audio playback | Run Lavalink v4 with Docker Compose or Java. |

```sh
git clone https://github.com/mariathdev/WaguriBot.git
cd WaguriBot
npm ci
cp .env.example .env
```

Set `DISCORD_TOKEN`, `DISCORD_CLIENT_ID` and `DISCORD_GUILD_ID` in `.env`.
For music, configure the Lavalink connection and start the service with `docker compose up -d`.

```sh
npm run deploy
npm start
```

Run `/ping` in the server to check latency. Restarting the bot clears the queue and open initiative sessions.

<details>
<summary>Startup scripts and manual Lavalink setup</summary>

`./start.sh` on Linux or macOS and `start.bat` on Windows handle startup.

### Without Docker

Download [Lavalink v4](https://github.com/lavalink-devs/Lavalink/releases) and
the YouTube plugin. On Windows, `start.bat` looks in `C:\Lavalink`; point it
elsewhere with `set LAVALINK_HOME=D:\Lavalink`. On any system:

```bash
java -jar Lavalink.jar
```

Lavalink listens only on `127.0.0.1` under Compose: it should never be exposed
to the internet.

</details>

## Commands

### Music

| Command | What it does |
|---|---|
| `/play` | Plays or queues a track from YouTube, SoundCloud or Spotify |
| `/pause` · `/resume` | Pauses and resumes |
| `/skip` | Skips the current track |
| `/stop` | Stops and clears the queue |
| `/queue` | Shows the queue, paginated 10 at a time |
| `/disconnect` | Leaves the voice channel |

### RPG dice

| Command | What it does |
|---|---|
| `/roll` | Rolls in tabletop notation: `2d6+3`, `4d6kh3`, `d20` |
| `/initiative` | Opens an initiative session, or rolls yours |
| `/end` | Ends the session and shows the turn order |

Crits and critical failures get a GIF, if `GIF_API_KEY` is configured.

### Utilities

| Command | What it does |
|---|---|
| `/ping` | Latency |
| `/status` | Uptime, memory and state |
| `/help` | Lists everything, assembled from the loaded commands |

## Appearance

Set the display name and accent in `.env` and restart the bot. Quote hex values so dotenv keeps the leading hash.

```dotenv
BRAND_NAME="Table Seven"
BRAND_COLOR="#505055"
```

<details>
<summary>Color defaults and artwork</summary>

| Token | Default | Where it shows up |
|---|---|---|
| `BRAND_COLOR` | `#1C1C1C` | Ordinary replies: queue, help, rolls, initiative, status |
| `BRAND_COLOR_SUCCESS` | `#22C55E` | Now playing, session ended |
| `BRAND_COLOR_WARNING` | `#F59E0B` | Warnings: no active session, nothing queued |
| `BRAND_COLOR_ERROR` | `#EF4444` | Command and playback failures |

An invalid color doesn't take the bot down: it warns in the log and falls back
to the default.

[Brand settings](src/config/brand.js) define the default name, palette and artwork.
`BRAND_LOGO` and `BRAND_BANNER` point to local assets checked by the validation script.
The README uses [its own banner](docs/images/banner.svg).

</details>

## Configuration

| Group | Required | Without it |
|---|---|---|
| `DISCORD_*` | **Yes** | The bot doesn't start |
| `BRAND_*` | No | Uses the Waguri identity |
| `LAVALINK_*` | For music | The music commands stay off, everything else works |
| `SPOTIFY_*` | No | Spotify links don't resolve; YouTube and SoundCloud carry on |
| `GIF_API_KEY` | No | `/roll` replies without a GIF |

On startup, the bot says in the log what stayed off and why.

## Development

Run `npm run check` for syntax, brand assets and tracked credentials. Run `node --test` to check command discovery and help output offline.

[The loader](src/handlers/commandHandler.js) discovers files in [src/commands](src/commands).
Each command exports `data` and `execute`. New commands appear under Utilities until assigned a group.
Run `npm run deploy` again when the slash command definitions change.

## License

The code is available under the [MIT license](LICENSE). The Waguri name and artwork belong to Waguri.
Use your own identity when distributing a branded version.

<p align="center"><a href="https://waguri.dev/"><img src="docs/brand/waguri-mark.svg" alt="" width="17" height="19"></a> &nbsp;<sub>Desenvolvido por <a href="https://waguri.dev/">Waguri.dev</a></sub></p>
