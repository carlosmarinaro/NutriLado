import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { query } from "@anthropic-ai/claude-agent-sdk";

const PORT = process.env.PORT || 3001;
const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(__dirname, "public");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

const PROMPTS = {
  idea: `Sos un asistente que ayuda a generar ideas de contenido sobre nutrición con rigor científico.
Dado un tema, devolvé 5 ideas concretas, cada una con:
- Título atractivo
- Formato sugerido (carrusel IG, video YT, post de texto, etc.)
- Hook de 1 línea
Formato: Markdown con lista numerada.
Respondé directamente con la lista, sin preámbulo ni explicaciones.`,
  "carrusel-ig": `Sos un creador de contenido sobre nutrición basado en evidencia. Generá un carrusel de Instagram de 6 slides sobre el tema dado.
Devolvé JSON con esta forma exacta:
{
  "titulo": "...",
  "slides": [
    {"tipo": "hook", "titulo": "...", "cuerpo": "..."},
    {"tipo": "texto", "titulo": "...", "cuerpo": "..."}
  ]
}
Reglas: cuerpo de 2-4 líneas por slide, lenguaje claro, sin pseudociencia, último slide con CTA.
Respondé sólo con el JSON, sin texto antes o después.`,
  "guion-yt": `Sos guionista de contenido sobre nutrición. Generá un guion para video YouTube de 4-6 minutos sobre el tema dado.
Estructura: hook (15s), intro (30s), 3 puntos clave (cada uno ~1 min), cierre + CTA (30s).
Devolvé en Markdown con secciones y tiempos estimados entre paréntesis.
Respondé directamente con el guion, sin preámbulo.`,
};

async function generate({ tema, tipo }) {
  const systemPrompt = PROMPTS[tipo] || PROMPTS.idea;
  const parts = [];
  for await (const m of query({
    prompt: tema,
    options: {
      systemPrompt,
      allowedTools: [],
      permissionMode: "bypassPermissions",
    },
  })) {
    if (m.type === "assistant" && m.message?.content) {
      for (const block of m.message.content) {
        if (block.type === "text") parts.push(block.text);
      }
    }
    if (m.type === "result") break;
  }
  return parts.join("");
}

async function readBody(req) {
  let body = "";
  for await (const chunk of req) body += chunk;
  return body;
}

const server = createServer(async (req, res) => {
  try {
    if (req.method === "POST" && req.url === "/api/generate") {
      const { tema, tipo } = JSON.parse(await readBody(req));
      if (!tema || tema.trim().length < 3) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Tema demasiado corto" }));
        return;
      }
      const text = await generate({ tema, tipo });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ text }));
      return;
    }

    if (req.method === "GET") {
      const path = req.url === "/" ? "/index.html" : req.url.split("?")[0];
      const safePath = path.replace(/\.\./g, "");
      const filePath = join(PUBLIC_DIR, safePath);
      const data = await readFile(filePath);
      res.writeHead(200, { "Content-Type": MIME[extname(filePath)] || "application/octet-stream" });
      res.end(data);
      return;
    }

    res.writeHead(404).end("Not found");
  } catch (err) {
    if (err.code === "ENOENT") {
      res.writeHead(404).end("Not found");
      return;
    }
    console.error(err);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err.message }));
  }
});

server.listen(PORT, () => console.log(`> Listening on http://localhost:${PORT}`));
