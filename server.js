// Hanami: Scramjet v2 proxy + built-in Wisp server + yt-dlp music API
// Needs: Node 22+, internet at startup (bootstrap downloads Scramjet), yt-dlp (+ffmpeg) on PATH for music.
import http from "node:http";
import crypto from "node:crypto";
import { execFile, spawn } from "node:child_process";
import express from "express";
import { WebSocketServer, WebSocket } from "ws";
import { bootstrap } from "@mercuryworkshop/proxy-bootstrap";

const PORT = process.env.PORT || 3030;
// Wisp backend. Default: Mercury Workshop's public demo server (fine for testing, may be rate-limited).
// Set WISP_URL=builtin to use the Wisp server that proxy-bootstrap runs inside this process instead.
const WISP_URL = process.env.WISP_URL || "wss://wisp.mercurywork.shop/";

// Serves sw.js, Scramjet, controller, libcurl transport, and the Wisp server (/wisp/) automatically
const { routeRequest, routeUpgrade } = await bootstrap({ transport: "libcurl" });

// Optional password gate: set PASSWORD in your host's environment variables (any username works)
const PASSWORD = process.env.PASSWORD || "";
function authed(req) {
  if (!PASSWORD) return true;
  const h = req.headers.authorization || "";
  if (!h.startsWith("Basic ")) return false;
  const pass = Buffer.from(h.slice(6), "base64").toString().split(":").slice(1).join(":");
  const a = Buffer.from(pass), b = Buffer.from(PASSWORD);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const app = express();
app.use((req, res, next) => {
  if (authed(req)) return next();
  res.set("WWW-Authenticate", 'Basic realm="Hanami"').status(401).end("Password required");
});
app.use((req, res, next) => (routeRequest(req, res) ? undefined : next()));

/* ---------- Music API (yt-dlp) ---------- */
const OK_HOST = /^https?:\/\/(www\.|m\.|music\.)?(youtube\.com|youtu\.be|soundcloud\.com|on\.soundcloud\.com)\//i;

app.get("/api/search", (req, res) => {
  const q = String(req.query.q || "").slice(0, 200);
  const prefix = req.query.src === "yt" ? "ytsearch12" : "scsearch12";
  if (!q) return res.json([]);
  execFile(
    "yt-dlp",
    ["--flat-playlist", "-J", "--no-warnings", `${prefix}:${q}`],
    { maxBuffer: 20e6, timeout: 30000 },
    (err, out) => {
      if (err) return res.status(500).json({ error: "yt-dlp failed. Is it installed and on your PATH?" });
      const j = JSON.parse(out);
      res.json(
        (j.entries || []).map((e) => ({
          title: e.title,
          artist: e.uploader || e.channel || "",
          duration: e.duration || 0,
          url: e.url || e.webpage_url,
          thumb: (e.thumbnails && e.thumbnails.at(-1)?.url) || e.thumbnail || "",
        }))
      );
    }
  );
});

app.get("/api/stream", (req, res) => {
  const url = String(req.query.url || "");
  if (!OK_HOST.test(url)) return res.status(400).end("Unsupported URL");
  const p = spawn("yt-dlp", ["-f", "bestaudio", "-o", "-", "--no-playlist", "--no-warnings", "--", url]);
  res.writeHead(200, { "content-type": "audio/mp4", "cache-control": "no-store" });
  p.stdout.pipe(res);
  p.on("error", () => res.end());
  res.on("close", () => p.kill("SIGKILL"));
});

app.use(express.static("public"));

const server = http.createServer(app);
const wss = new WebSocketServer({ noServer: true });
server.on("upgrade", (req, socket, head) => {
  if (!authed(req)) return socket.destroy();
  const isWisp = req.url.startsWith("/wisp/");
  if (!isWisp || WISP_URL === "builtin") return void (routeUpgrade(req, socket, head) || socket.destroy());
  // Relay the browser's /wisp/ socket to the remote Wisp server
  wss.handleUpgrade(req, socket, head, (client) => {
    const upstream = new WebSocket(WISP_URL);
    const queue = [];
    const send = (d, bin) => upstream.send(d, { binary: bin });
    client.on("message", (d, bin) => (upstream.readyState === WebSocket.OPEN ? send(d, bin) : queue.push([d, bin])));
    upstream.on("open", () => queue.splice(0).forEach(([d, b]) => send(d, b)));
    upstream.on("message", (d, bin) => client.readyState === WebSocket.OPEN && client.send(d, { binary: bin }));
    const close = () => { client.terminate(); upstream.terminate(); };
    for (const w of [client, upstream]) { w.on("close", close); w.on("error", close); }
  });
});
server.listen(PORT, () => console.log(`Hanami running at http://localhost:${PORT} (wisp: ${WISP_URL})`));
