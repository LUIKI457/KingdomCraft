# KingdomCraft

Portal da comunidade Minecraft Java: apresentação do mundo, regras, inscrições e painel comunitário.

## O que está implementado

- Portal responsivo com identidade visual de reino medieval.
- Regras do servidor: guildas em dupla/trio temporário, alianças, Livro das Guerras, Cobre (assado), propriedades privadas e públicas.
- Cadastro e login por Supabase Auth.
- Painéis para guildas, propostas de aliança, propriedades, guerras, tarefas e anúncios do mercado.
- Inscrições de jogadores gravadas na tabela `applications` existente.
- Listagens públicas com criação autenticada; Row Level Security no banco.
- Publicação via GitHub Pages.

## Conectar o banco JogoPerfeito

O site está apontado para o projeto Supabase **JogoPerfeito** (`dzxkvtjcuuzpmncnyzlt`). A URL e a chave publicável (publishable) estão em `config.js`. Essa chave é feita para uso no navegador; nunca coloque uma chave `service_role` no repositório.

Para ativar os painéis comunitários, abra o projeto JogoPerfeito → SQL Editor e execute o arquivo:

`supabase/kingdomcraft-community.sql`

A migração é aditiva: cria tabelas `kc_*` e políticas próprias, sem apagar ou reescrever as tabelas e os dados existentes. A tabela de inscrições `applications` não é alterada.

Depois, em Authentication → Providers / URL Configuration, habilite Email e configure as URLs autorizadas para:
- `https://luiki457.github.io`
- `https://luiki457.github.io/KingdomCraft/`

Se a confirmação por e-mail estiver ativada, novos usuários precisam confirmar o endereço antes de entrar.

## Observações importantes

- Os formulários comunitários exigem conta autenticada.
- Os anúncios de mercado registram ofertas e pedidos em Cobre (assado); não movimentam itens dentro do Minecraft nem transferem saldo automaticamente.
- O registro de propriedade é um livro administrativo do site. A proteção física da área ainda precisa ser aplicada no servidor Minecraft por plugins/comandos e pela equipe.
- O Livro das Guerras registra declarações e termos; não inicia combates automaticamente.
- O IP do servidor não foi inventado. Configure `serverAddress` em `config.js` quando o endereço definitivo estiver confirmado.
- A equipe deve moderar alianças, tarefas, propriedades e conflitos. Não use o site como substituto de backups ou permissões dentro do servidor.

## Publicar

O GitHub Actions publica a raiz do repositório em:
https://luiki457.github.io/KingdomCraft/
