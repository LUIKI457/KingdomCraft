# KingdomCraft

Site de apresentação e inscrição para a comunidade KingdomCraft (Minecraft Java).

## Estrutura

- `index.html`: página do site.
- `styles.css`: identidade visual responsiva.
- `app.js`: navegação mobile, validação e envio das inscrições.
- `config.js`: configuração pública do Supabase.
- `assets/`: artes enviadas para o projeto.
- `supabase/schema.sql`: tabela e políticas de segurança para inscrições.
- `.github/workflows/pages.yml`: publicação pelo GitHub Pages.

## Ativar inscrições reais

O formulário não grava dados localmente nem simula um envio. Para receber cadastros:

1. Crie um projeto no Supabase.
2. Abra o SQL Editor e execute `supabase/schema.sql`.
3. Em Project Settings → API, copie a Project URL e a chave **anon/public**.
4. Preencha `supabaseUrl` e `supabaseAnonKey` em `config.js`.
5. Publique novamente o site.

Use somente a chave anon/public no navegador. Nunca coloque a chave `service_role` neste repositório.

As inscrições são criadas com status `pending`. A equipe pode consultar e analisar os registros pelo painel de tabela do Supabase. As políticas não permitem que visitantes leiam ou alterem inscrições.

## Publicar no GitHub Pages

O workflow em `.github/workflows/pages.yml` publica os arquivos da raiz do repositório. No GitHub, abra **Settings → Pages**, escolha **GitHub Actions** como origem de publicação e aguarde a execução do workflow na branch `main`.

A URL esperada é:

`https://luiki457.github.io/KingdomCraft/`

## Informações do servidor

O site identifica a edição Java, conforme a definição do projeto. O endereço/IP e a versão exata do Minecraft não foram incluídos porque ainda não foram informados. O site também não promete disponibilidade 24 horas: isso depende do computador ou aparelho que hospeda o servidor e de o processo do Minecraft permanecer ativo.
