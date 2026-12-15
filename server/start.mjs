import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { openStore, lookup, submit } from "./store.mjs";

const db = openStore();
const counts = new Map();
setInterval(() => counts.clear(), 60000).unref();
const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".html": "text/html",
};
createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");
  const json = (status, data = {}) =>
    res
      .writeHead(status, { "Content-Type": "application/json" })
      .end(JSON.stringify(data));
  if (path.startsWith("/api/")) {
    if (!["/api/requests", "/api/status"].includes(path)) return json(404);
    if (
      req.method !== "POST" ||
      req.headers["content-type"] !== "application/json"
    )
      return json(400);
    const ip = req.socket.remoteAddress;
    counts.set(ip, (counts.get(ip) || 0) + 1);
    if (counts.get(ip) > 60) return json(429);
    let data;
    try {
      const parts = [];
      let bytes = 0;
      for await (const chunk of req) {
        bytes += chunk.length;
        if (bytes > 8192) return json(413);
        parts.push(chunk);
      }
      data = JSON.parse(Buffer.concat(parts).toString());
    } catch {
      return json(400);
    }
    try {
      if (path === "/api/status") {
        const result = lookup(db, data?.code);
        return result ? json(200, result) : json(404);
      }
      const result = submit(db, data);
      return result ? json(201, result) : json(422);
    } catch {
      return json(500);
    }
  }
  if (req.method !== "GET" && req.method !== "HEAD") return json(405);
  const file = /^\/(assets\/[\w.-]+|favicon\.svg|icons\.svg)$/.test(path)
    ? path
    : "/index.html";
  try {
    const content = await readFile("dist" + file);
    res
      .writeHead(200, {
        "Content-Type": types[extname(file)] || "application/octet-stream",
        "Cache-Control": file.startsWith("/assets/")
          ? "public,max-age=31536000,immutable"
          : "no-cache",
      })
      .end(content);
  } catch {
    json(404);
  }
}).listen(Number(process.env.PORT || 3000), process.env.HOST || "127.0.0.1");
