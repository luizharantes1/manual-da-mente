# Manual da Mente 🧠

> Plataforma de aprendizado rápido sobre psicologia, comportamento humano e tomada de decisão.

---

## Como rodar

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

---

## Como o projeto funciona

### Visão Geral

O app é uma **SPA (Single Page Application)** — uma única página HTML que o React controla. A "navegação" entre Home, Biblioteca e Favoritos acontece via estado JavaScript (`useState`), sem recarregar a página.

```
index.html          → HTML base (div#root)
  └── main.jsx      → Monta o React no div#root
        └── App.jsx → Gerencia qual página mostrar + estado de favoritos
              ├── Home.jsx       → Conceito do dia
              ├── Biblioteca.jsx → Lista filtrável de conceitos
              ├── Favoritos.jsx  → Conceitos salvos
              └── NavBar.jsx     → Menu inferior fixo
```

### Fluxo de dados

```
conceitos.js (dados)
    ↓
App.jsx (estado global: favoritos)
    ↓ props
  Home / Biblioteca / Favoritos
    ↓
  ConceitoCard / DetalheConceito (exibição)
    ↓
  localStorage (persistência)
```

---

## Como adicionar novos conceitos

Abra `src/data/conceitos.js` e adicione um novo objeto ao array:

```js
{
  id: 16,                          // próximo número disponível
  titulo: "Nome do Conceito",
  descricao: "Explicação em 1-2 frases curtas e claras.",
  exemplo: "Situação real do dia a dia que ilustra o conceito.",
  aplicacao: "Como usar isso na prática hoje mesmo.",
  categoria: "Hábitos",            // uma das 4 categorias existentes
  emoji: "🌱",                     // emoji que representa o conceito
},
```

**Categorias disponíveis:**
- `"Vieses Cognitivos"` — distorções no raciocínio
- `"Hábitos"` — formação e mudança de comportamentos
- `"Produtividade"` — gestão de tempo e energia
- `"Comportamento"` — influência e tomada de decisão

---

## Como modificar o design

### Mudar cores

Edite as variáveis em `src/index.css`:

```css
:root {
  --bg-base: #07090f;           /* fundo da página */
  --accent-primary: #6d5ffc;    /* cor de destaque (roxo) */
  --text-primary: #eef2ff;      /* texto principal */
}
```

### Mudar fontes

No `index.html`, troque a URL do Google Fonts. Em `index.css`:

```css
:root {
  --font-display: 'SuaNovaFonte', sans-serif;
  --font-body: 'SuaFonteCorpo', sans-serif;
}
```

### Mudar cores das categorias

```css
:root {
  --cat-vieses:        #f59e0b;   /* amarelo */
  --cat-habitos:       #10b981;   /* verde */
  --cat-produtividade: #3b82f6;   /* azul */
  --cat-comportamento: #ec4899;   /* rosa */
}
```

---

## Como evoluir o projeto

### Nível 1 — Melhorias de frontend

- [ ] **Swipe gestures** — deslizar para trocar conceito (biblioteca `react-swipeable`)
- [ ] **Modo claro** — tema light alternativo com `prefers-color-scheme`
- [ ] **Compartilhar conceito** — botão que usa a Web Share API
- [ ] **PWA** — transformar em app instalável (adicionar `manifest.json` + Service Worker)
- [ ] **Animações de categoria** — transição suave ao filtrar na Biblioteca

### Nível 2 — Backend e dados

- [ ] **API REST** — Node.js + Express ou Next.js com endpoints `/conceitos`
- [ ] **Banco de dados** — PostgreSQL ou MongoDB para armazenar conceitos
- [ ] **CMS Headless** — Contentful ou Sanity para editar conceitos sem código
- [ ] **Busca avançada** — Algolia ou busca full-text no banco

### Nível 3 — Usuários e personalização

- [ ] **Autenticação** — login com Google via Firebase Auth ou Auth0
- [ ] **Favoritos na nuvem** — sincronizar entre dispositivos
- [ ] **Progresso** — rastrear quais conceitos foram vistos
- [ ] **Notificações** — lembrete diário do novo conceito (Push API)
- [ ] **Conquistas** — gamificação (sequência de dias, categorias exploradas)

### Nível 4 — App mobile nativo

- [ ] **React Native** — reutilizar a lógica, reescrever só a UI para mobile nativo
- [ ] **Expo** — forma mais simples de criar app React Native com acesso à câmera, notificações, etc.

---

## Estrutura de arquivos

```
manual-da-mente/
├── index.html                    # HTML base
├── package.json                  # Dependências
├── vite.config.js               # Configuração do bundler
├── public/
│   └── favicon.svg              # Ícone do app
└── src/
    ├── main.jsx                 # Ponto de entrada React
    ├── index.css                # Design system global (variáveis CSS)
    ├── App.jsx                  # Componente raiz + roteamento
    ├── App.module.css
    │
    ├── data/
    │   └── conceitos.js         # "Banco de dados" dos conceitos
    │
    ├── hooks/
    │   └── useFavoritos.js      # Lógica de favoritos + localStorage
    │
    ├── components/              # Componentes reutilizáveis
    │   ├── NavBar.jsx           # Menu inferior
    │   ├── NavBar.module.css
    │   ├── CategoriaTag.jsx     # Badge colorido de categoria
    │   ├── CategoriaTag.module.css
    │   ├── BotaoSalvar.jsx      # Botão ♥ com animação
    │   ├── BotaoSalvar.module.css
    │   ├── ConceitoCard.jsx     # Card da biblioteca
    │   ├── ConceitoCard.module.css
    │   ├── DetalheConceito.jsx  # Bottom sheet de detalhes
    │   └── DetalheConceito.module.css
    │
    └── pages/                   # Uma pasta por "tela"
        ├── Home.jsx             # Conceito do dia
        ├── Home.module.css
        ├── Biblioteca.jsx       # Lista com busca e filtros
        ├── Biblioteca.module.css
        ├── Favoritos.jsx        # Conceitos salvos
        └── Favoritos.module.css
```

---

## Tecnologias

| Tecnologia | Versão | Para que serve |
|---|---|---|
| React | 18 | Biblioteca de UI (componentes + estado) |
| Vite | 5 | Bundler (compila e serve o projeto) |
| CSS Modules | — | CSS com escopo por componente |
| Google Fonts | — | Tipografia (Syne + DM Sans) |
| localStorage | nativo | Persistência de favoritos |

---

*Projeto desenvolvido como portfólio. Design inspirado em apps como Linear, Notion e iOS.*
