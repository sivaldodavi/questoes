# Meus Simulados

Site estático, sem build. Funciona direto no Cloudflare Pages.

## Estrutura

- `index.html`: painel com estatísticas
- `erros.html`: caderno de erros
- `questao.html`: tela de resolução de questão
- `css/style.css`: tema escuro
- `data/`: onde vão as questões e o histórico (ainda vazio)

## Publicar no Cloudflare Pages via GitHub

1. Crie um repositório no GitHub e envie todos estes arquivos para a raiz.
2. No Cloudflare, vá em Workers & Pages → Create → Pages → Connect to Git e escolha o repositório.
3. Em "Build settings":
   - Framework preset: None
   - Build command: (deixe vazio)
   - Build output directory: `/`
4. Salve e faça o deploy. Cada `git push` publica de novo.

## Próximos passos

- Ligar o gabarito e as questões a arquivos em `data/` (JSON ou YAML).
- Migrar para Hugo, se quiser, usando a mesma estrutura de dados.
