# GOE Command Center — Academia GOE

Portal institucional independente da GOE, aliança do **Police Chief / Estado 166**, desenvolvido por **Belladonna** com créditos à [Luna Fleur Tecnologia & Marketing](https://lunafleur.com.br).

## Escopo

Site aberto, sem login, área de membros, banco de dados ou PWA. Inclui:

- Home cinematográfica e responsiva, com emblema provisório feito em CSS;
- Academia com **4 capítulos** de formação e **4 manuais de eventos** em uma biblioteca separada;
- Infográficos esquemáticos dos quatro eventos e do desenvolvimento;
- Indicadores de leitura, rotina diária dentro do manual, calculadora de aceleradores e conversor de fusos;
- Pesquisa de capítulos, regras vigentes do Estado 166 e FAQ;
- Progressão salva **somente neste navegador** (LocalStorage).

As atribuições específicas R1–R5 e alguns detalhes das capturas do Treino ainda precisam de confirmação. O portal não tem vínculo oficial com a desenvolvedora ou instituições policiais reais.

## Tecnologias

- **React 19 + TypeScript + React Router**;
- **Node.js + Vite 6** para desenvolvimento e compilação;
- **Python + FastAPI** para API opcional;
- CSS responsivo e animações com suporte a movimento reduzido;
- JSON estático em `src/content/chapters.json`.

## Executar localmente

Requer Node.js 22 ou versão compatível.

```bash
npm install
npm run dev
```

Abra o endereço informado no terminal (geralmente `http://localhost:5173`).

Verificação e build:

```bash
npm run check
npm test
npm run build
```

O Vite gera **`dist/index.html`**. As URLs usam `/#/manual/1` para funcionar em hospedagem estática sem configuração de rewrite.

## Backend Python (opcional)

```bash
python -m venv .venv
# Ative o ambiente virtual no seu terminal.
pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

Endpoints: `/api/health` e `/api/chapters`. O frontend consome JSON local e não depende do backend para funcionar. Se `dist` estiver presente, FastAPI também pode servir o build gerado.

## Publicar na Hostinger

**Plano com hospedagem estática:** use `npm run build` e envie **o conteúdo de `dist/`** para a raiz do subdomínio (não a pasta `src/` nem o código TypeScript). Caso use GitHub Actions, o workflow disponibiliza o artefato `goe-dist` após um build bem-sucedido. Verifique o caminho do subdomínio e a existência de `index.html` na pasta publicada.

**Plano com servidor Python:** FastAPI exige execução ASGI e infraestrutura compatível, como VPS. Node.js só é necessário para gerar o build do frontend; não é necessário mantê-lo em execução para servir o site estático.

## Estrutura

```text
index.html
src/
  main.tsx
  styles.css
  content/chapters.json
  lib/catalog.ts
  lib/tools.ts
  components/
    Academy.tsx
    EventDiagram.tsx
    Home.tsx
    Events.tsx
    EventCards.tsx
    Tools.tsx
    Reveal.tsx
tests/tools.test.mjs
backend/
  main.py
  requirements.txt
.github/workflows/validate.yml
```

## Próximas melhorias

Logo definitiva, revisão integral das regras junto das capturas do jogo, material ilustrado complementar, testes de navegador e publicação final.

**Desenvolvido por Belladonna ♡ · [Luna Fleur](https://lunafleur.com.br)**

