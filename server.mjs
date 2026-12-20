import { createReadStream, existsSync, statSync } from "node:fs";
import http from "node:http";
import https from "node:https";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const distDir = resolve(fileURLToPath(new URL("./dist", import.meta.url)));
const port = Number(process.env.PORT) || 3000;
const apiOrigin = process.env.API_ORIGIN || "http://127.0.0.1:8000";

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const MEDIA_FILE = /\.(avif|bmp|gif|ico|jpe?g|png|svg|webp|pdf|mp3|mp4|webm)$/i;

function sendFile(res, filePath, status = 200) {
  const type = mimeTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream";
  res.writeHead(status, { "Content-Type": type });
  createReadStream(filePath).pipe(res);
}

function safeFile(urlPath) {
  const decoded = decodeURIComponent((urlPath ?? "/").split("?")[0]);
  const filePath = normalize(join(distDir, decoded));
  if (!filePath.startsWith(distDir)) return null;
  return filePath;
}

function pathnameOf(urlPath) {
  try {
    return new URL(urlPath, "http://localhost").pathname;
  } catch {
    return "/";
  }
}

function shouldProxy(pathname) {
  return pathname === "/api" || pathname.startsWith("/api/") || MEDIA_FILE.test(pathname);
}

function proxyToApi(req, res) {
  const target = new URL(req.url ?? "/", apiOrigin);
  const transport = target.protocol === "https:" ? https : http;
  const headers = { ...req.headers, host: target.host };
  delete headers.connection;

  const upstream = transport.request(
    {
      protocol: target.protocol,
      hostname: target.hostname,
      port: target.port,
      path: `${target.pathname}${target.search}`,
      method: req.method,
      headers,
    },
    (apiRes) => {
      res.writeHead(apiRes.statusCode ?? 502, apiRes.headers);
      apiRes.pipe(res);
    },
  );

  upstream.on("error", (error) => {
    console.error("API proxy error:", error.message);
    if (!res.headersSent) {
      res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ success: false, message: "API unavailable" }));
    } else {
      res.end();
    }
  });

  req.pipe(upstream);
}

const server = createServer((req, res) => {
  const pathname = pathnameOf(req.url ?? "/");
  const requested = safeFile(req.url ?? "/");
  if (!requested) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }

  if (existsSync(requested) && statSync(requested).isFile()) {
    sendFile(res, requested);
    return;
  }

  if (shouldProxy(pathname)) {
    proxyToApi(req, res);
    return;
  }

  const indexPath = join(distDir, "index.html");
  if (existsSync(indexPath)) {
    sendFile(res, indexPath);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Serving dist/ on http://localhost:${port}/`);
  console.log(`Proxying /api to ${apiOrigin}`);
});
