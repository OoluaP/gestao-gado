# Gestão de Gado — site

Controle de rebanho, despesas e acerto entre sócios (parceria de lucro).

- **Site (telas):** arquivos desta pasta, hospedados de graça no GitHub Pages.
- **Banco e login:** Supabase (plano gratuito). Dois acessos: **Administrador** (lança, edita e exclui) e **Visitante** (só olha). Quem pode gravar é decidido pelo banco, não pela tela.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app |
| `config.js` | Endereço e chave pública do Supabase + e-mails dos dois acessos |
| `icon-*.png`, `manifest.webmanifest` | Ícone para "Adicionar à tela inicial" |

Os arquivos `.sql` **não** vão para o GitHub (o 3º tem os valores do rebanho).

## Colocar no ar

1. **Supabase → SQL Editor:** rodar `1-criar-banco.sql`.
2. **Supabase → Authentication → Users → Add user** (marcar *Auto Confirm*), um para cada acesso:
   - `paulo@gestaogado.app` — senha do administrador
   - `visitante@gestaogado.app` — senha do visitante
   (O Supabase exige senha com pelo menos 6 caracteres.)
3. **SQL Editor:** rodar `2-liberar-usuarios.sql` e depois `3-importar-dados.sql`.
4. **Project Settings → API Keys:** copiar *Project URL* e a chave *publishable* para o `config.js`.
5. **GitHub:** repositório público `gestao-gado` com `index.html`, `config.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png` e `.nojekyll` → Settings → Pages → Branch `main`, pasta `/ (root)` → Save.
6. Endereço: `https://ooluap.github.io/gestao-gado/`

Nunca coloque no site a **service_role key** nem a senha do banco.

## Manutenção

- Trocar senha: Authentication → Users → escolher o usuário → *Reset password* / *Update user*.
- Bloquear o visitante: Authentication → Users → apagar o usuário `visitante@gestaogado.app`.
