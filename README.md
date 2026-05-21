# Nutri Studio

App simple para generar contenido sobre nutrición usando Claude.

Una sola página HTML, un server Node mínimo. Sin base de datos.

## Setup

```bash
npm install
cp .env.example .env
# Editar .env y poner tu ANTHROPIC_API_KEY
npm start
```

Abrir http://localhost:3000

## Cómo conseguir la API key

1. https://console.anthropic.com/
2. Crear cuenta → API Keys → Create Key
3. Copiar la key (empieza con `sk-ant-...`) y pegarla en `.env`

## Estructura

```
server.js       → server Node nativo + endpoint /api/generate
public/         → index.html, app.js, style.css
.env            → ANTHROPIC_API_KEY (ignorado por git)
```
