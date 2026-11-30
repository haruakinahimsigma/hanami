# Hanami

Scramjet v2 proxy (service worker) with a cozy themed home screen, falling petals or snow, procedural trees, fairy lights, a Spotify-style music player (SoundCloud / YouTube via yt-dlp) and a full settings page.

## Run locally
1. Node 22+, plus yt-dlp and ffmpeg on your PATH (only needed for music)
2. `npm install`
3. `npm start` -> http://localhost:3030

## Deploy (Railway / Render / Fly)
The included `Dockerfile` installs Node 22, yt-dlp and ffmpeg for you. Push this folder to GitHub and deploy it as a Docker service; the host provides HTTPS and the `PORT` variable.

## Environment variables
- `PASSWORD`  : optional. Asks for this password (any username) before anything loads.
- `WISP_URL`  : Wisp server to use. Default `wss://wisp.mercurywork.shop/` (Mercury Workshop public demo). Use `builtin` to run Wisp inside this server.

## Putting it on GitHub
```
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOURNAME/hanami.git
git push -u origin main
```
Then connect that repo in Railway (New Project > Deploy from GitHub repo).
