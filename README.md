# GOE Command Center

React + TypeScript + Node.js/Vite + Python/FastAPI. Sem login, banco ou PWA.

## Frontend
`npm install` e `npm run dev`. Validação: `npm run check`. Build: `npm run build`.

## Python
`python -m venv .venv`, ative o ambiente, `pip install -r backend/requirements.txt`, `python -m uvicorn backend.main:app --port 8000`. Após o build, FastAPI serve dist e API. A interface usa JSON local e não depende da API.

## Hostinger
Para hospedagem estática, publique o conteúdo de dist na raiz do subdomínio. Para FastAPI, use ambiente com suporte a Python/ASGI, como VPS. Rotas hash não exigem rewrite. Não publique node_modules ou .venv.

Pendências: logo, imagens originais, revisão dos manuais, testes e deploy.

Belladonna / [Luna Fleur](https://lunafleur.com.br).
