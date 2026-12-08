# Simulados - Site de Questões (Hugo)

Site estático para praticar questões de concursos/certificações, construído com Hugo.

## Estrutura

```
├── archetypes/         # Templates para novas questões
├── content/            # Páginas do site
│   ├── _index.md       # Página inicial (painel)
│   ├── questao.md      # Tela de resolução de questão
│   └── erros.md        # Caderno de erros
├── data/               # Dados (YAML)
│   ├── stats.yaml      # Estatísticas do painel
│   └── erros.yaml      # Itens do caderno de erros
├── layouts/            # Templates Hugo
│   ├── _default/
│   │   └── baseof.html # Layout base
│   ├── index.html      # Template do painel
│   ├── questao.html    # Template da questão
│   ├── erros.html      # Template do caderno de erros
│   └── partials/       # Partials (header, footer)
├── static/             # Assets estáticos
│   ├── css/style.css   # Estilos
│   └── js/             # JavaScript
└── hugo.toml           # Configuração do Hugo
```

## Desenvolvimento

```bash
# Instalar Hugo (via mise)
mise use -g hugo@0.170.1

# Servidor de desenvolvimento
hugo server -D

# Build de produção
hugo --gc --minify
```

O site será gerado na pasta `public/`.

## Deploy no Cloudflare Pages

1. Conecte o repositório no Cloudflare Pages
2. Build command: `hugo --gc --minify`
3. Build output directory: `public`
4. O `wrangler.toml` já está configurado para isso

## Dados

Edite os arquivos em `data/` para personalizar:
- `stats.yaml` — estatísticas do painel principal
- `erros.yaml` — itens do caderno de erros

## Novas questões

```bash
hugo new content/questoes/minha-questao.md --kind questao
```

Use o archetype em `archetypes/questao.md` como base.