# Nutri Studio

App simple para generar contenido sobre nutrición usando Claude.

Una sola página HTML, un server Node mínimo. Sin base de datos, sin API key.
Usa la autenticación de **Claude Code** ya instalada en la máquina (tu plan Claude.ai).

## Requisitos

- Node.js >= 20
- [Claude Code](https://www.claude.com/product/claude-code) instalado y autenticado con tu cuenta Claude.ai

## Setup

```bash
npm install
npm start
```

Abrir http://localhost:3001

## Estructura

```
server.js       → server Node nativo + endpoint /api/generate (usa @anthropic-ai/claude-agent-sdk)
public/         → index.html, app.js, style.css
```
