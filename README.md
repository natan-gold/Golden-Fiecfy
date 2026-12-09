# 🎵 Golden-Fiecfy

Aplicação web de streaming de música inspirada no Spotify, desenvolvida com **React + Vite + Tailwind CSS** no frontend e **Laravel 12 + Sanctum** no backend, com integração à API do **Deezer** e gerenciamento completo de playlists.

---

## ✨ Funcionalidades

- 🔐 **Autenticação via Token (Laravel Sanctum):** cadastro, login, logout e consulta do usuário autenticado (`/api/me`).
- 🎶 **Catálogo e Busca em Tempo Real:** listagem de paradas musicais e busca de faixas/artistas via integração com a API do Deezer.
- ▶️ **Player Integrado:** reprodução de faixas com controle de fila e barra de progresso.
- 📂 **Gerenciamento de Playlists:** criação, listagem, adição/remoção de músicas, envio para lixeira (*soft delete*) e restauração.
- 🎤 **API RESTful Completa:** endpoints para Músicas, Artistas, Álbuns e Playlists.
- 🌓 **Tema Claro/Escuro & Responsivo:** interface adaptada para desktop e dispositivos móveis.

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Axios](https://axios-http.com/)
- [Sonner](https://sonner.emilkowal.ski/) (notificações toast)
- [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/) e [FontAwesome](https://fontawesome.com/)

### Backend
- [PHP 8.2+](https://www.php.net/)
- [Laravel 12](https://laravel.com/)
- [Laravel Sanctum](https://laravel.com/docs/sanctum) (autenticação via Bearer Token)
- Banco de dados SQLite (padrão local) ou MySQL/PostgreSQL

---

## 📁 Estrutura do Projeto

text
Golden-Fiecfy/
├── backend/                  # API RESTful em Laravel 12
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/  # Auth, Musica, Artisa, Albums, Playlist, Deezer
│   │   │   ├── Requests/     # Validações de entrada
│   │   │   └── Resources/    # Formatação de respostas JSON
│   │   └── Models/           # User, Song, Artist, Albums, Playlist, Genre
│   ├── config/
│   │   └── cors.php          # Configuração de CORS via CORS_ALLOWED_ORIGINS
│   ├── database/
│   │   └── migrations/       # Estrutura do banco de dados
│   └── routes/
│       └── api.php           # Rotas públicas e protegidas da API
│
└── frontend/                 # SPA em React + Vite + Tailwind CSS
    ├── src/
    │   ├── components/       # Player, Sidebar, Navbar, PlaylistCard, SongRow, etc.
    │   ├── contexts/         # AuthContext, PlayerContext, ThemeContext
    │   ├── pages/            # Login, Register, Profile
    │   └── services/
    │       └── api.js        # Instância Axios configurada com VITE_API_URL
    └── vercel.json           # Configuração de rewrite para SPA no Vercel


---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- **PHP >= 8.2** e **Composer**
- **Node.js >= 18** e **npm**

---

1️⃣ Configurando o Backend (Laravel)

bash
# Entre na pasta do backend
cd backend

# Instale as dependências do PHP
composer install

# Copie o arquivo de ambiente
cp .env.example .env

# Gere a chave da aplicação
php artisan key:generate

# Crie o banco SQLite (caso use SQLite) e rode as migrations
touch database/database.sqlite
php artisan migrate

# Inicie o servidor local
php artisan serve


> O backend estará disponível em `http://127.0.0.1:8000` (e a API em `http://127.0.0.1:8000/api`).


2️⃣ Configurando o Frontend (React + Vite)

Em outro terminal:

bash
# Entre na pasta do frontend
cd frontend

# Instale as dependências
npm install

# Copie o arquivo de exemplo de variáveis de ambiente
cp .env.example .env

# Inicie o servidor de desenvolvimento
npm run dev

Verifique o arquivo `frontend/.env`:

env
VITE_API_URL=http://127.0.0.1:8000/api


---

🌐 Variáveis de Ambiente & Deploy

Frontend (Vercel)
Configure o **Root Directory** como `frontend` e adicione a variável de ambiente:

env
VITE_API_URL=https://seu-backend.up.railway.app/api


> ⚠️ **Importante:** Inclua `https://` no início e `/api` no final (sem barra `/` após `/api`). Como o Vite injeta variáveis `VITE_*` em tempo de build, faça um **Redeploy** sem cache após alterar essa variável.

Backend (Railway)
No painel do Railway, configure suas variáveis padrão do Laravel (`APP_KEY`, `APP_URL`, banco de dados, etc.) e, se desejar restringir o CORS apenas ao domínio do frontend:

env
CORS_ALLOWED_ORIGINS=https://seu-projeto.vercel.app

*(Se não for definida, a configuração padrão em `config/cors.php` usa `*`.)*

---

📌 Principais Endpoints da API
Rotas Públicas
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/register` | Cadastrar novo usuário |
| `POST` | `/api/login` | Autenticar e obter Bearer Token |
| `GET` | `/api/musicas` | Listar músicas |
| `GET` | `/api/artistas` | Listar artistas |
| `GET` | `/api/albums` | Listar álbuns |
| `GET` | `/api/deezer/chart` | Top músicas do Deezer |
| `GET` | `/api/deezer/search?q=` | Buscar músicas no Deezer |

Rotas Protegidas (`Authorization: Bearer <token>`)
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/me` | Dados do usuário autenticado |
| `POST` | `/api/logout` | Revogar token atual |
| `GET` / `POST` | `/api/playlists` | Listar e criar playlists |
| `GET` / `PUT` / `DELETE` | `/api/playlists/{id}` | Detalhar, atualizar ou mover playlist para lixeira |
| `GET` | `/api/playlists/trash` | Listar playlists na lixeira |
| `POST` | `/api/playlists/{id}/restore` | Restaurar playlist da lixeira |
| `POST` / `DELETE` | `/api/playlists/{id}/songs` | Adicionar ou remover músicas da playlist |

---

📄 Licença

Este projeto foi desenvolvido para fins de estudo e portfólio.
