import { execFile } from "node:child_process";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../public", import.meta.url));
const host = "127.0.0.1";
const port = 4173;
const address = `http://${host}:${port}/`;
const openBrowser = process.platform === "win32" && process.argv.includes("--otvori");
const previewHeader = "X-Veksimus-Preview";
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

function respond(response, code, message) {
  response.writeHead(code, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(message);
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    respond(response, 405, "Pregled podržava zahteve GET i HEAD.");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, address).pathname);
  } catch {
    respond(response, 400, "Adresa nije ispravna.");
    return;
  }

  const path = resolve(site, `.${pathname === "/" ? "/index.html" : pathname}`);
  if (!path.startsWith(`${site}${sep}`)) {
    respond(response, 404, "Stranica nije pronađena.");
    return;
  }

  try {
    const file = await stat(path);
    if (!file.isFile()) {
      respond(response, 404, "Stranica nije pronađena.");
      return;
    }

    response.writeHead(200, {
      "Content-Type": types[extname(path)] ?? "application/octet-stream",
      "Content-Length": file.size,
      "Cache-Control": "no-cache",
      [previewHeader]: "1",
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }

    const stream = createReadStream(path);
    stream.on("error", () => response.destroy());
    stream.pipe(response);
  } catch {
    respond(response, 404, "Stranica nije pronađena.");
  }
});

function showPreview() {
  console.log(`Lokalni pregled je na ${address}`);
  if (!openBrowser) return;

  execFile("rundll32.exe", ["url.dll,FileProtocolHandler", address], (error) => {
    if (error) console.log(`Otvorite ${address} u pregledaču.`);
  });
}

server.on("error", async (error) => {
  if (error.code === "EADDRINUSE" && openBrowser) {
    const response = await fetch(address, { method: "HEAD", signal: AbortSignal.timeout(1500) }).catch(() => null);
    if (response?.headers.get(previewHeader) === "1") {
      showPreview();
      return;
    }
  }

  console.error(`Pokretanje lokalnog pregleda nije uspelo. ${error.message}`);
  process.exitCode = 1;
});

server.listen(port, host, showPreview);
