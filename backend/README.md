# ElevAIte Academy — Backend (Laravel 13)

REST API + admin panel for the ElevAIte Academy React site. Manages **courses**,
**blog posts**, and **contact enquiries**, using SQLite so it runs with no external
database server.

## Requirements

- PHP 8.3+ with `pdo_sqlite` and `sqlite3` extensions enabled
- Composer 2

> On this machine those two extensions were commented out in `php.ini` and have been
> enabled (a `php.ini.bak-before-sqlite` backup was left next to it).

## Setup

```bash
cd backend
composer install
cp .env.example .env          # already present here
php artisan key:generate      # already set
php artisan migrate --seed    # creates tables + seeds courses, blogs, admin user
php artisan storage:link      # serve admin-uploaded images
php artisan serve             # http://127.0.0.1:8000
```

### Seeded admin account

| Email | Password |
|-------|----------|
| `admin@elevaiteacademy.in` | `password` |

Override via `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` in `.env` before seeding.
Open the panel at **http://127.0.0.1:8000/admin**.

## Admin panel

- **Dashboard** — counts + latest enquiries and posts
- **Courses** — full CRUD, publish/hide toggle, image upload or URL, skills, badge, gradient
- **Blog Posts** — full CRUD, drafts vs. published, publish date, cover image
- **Enquiries** — inbox for the contact form, status workflow (new → contacted → closed),
  internal notes, WhatsApp/email shortcuts, CSV export

## Public API (consumed by the React frontend)

Base URL: `/api` · CORS origins configured via `FRONTEND_URLS` in `.env`.

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/courses` | Published courses (`?category=`, `?search=`) |
| GET | `/api/courses/{slug}` | Single course |
| GET | `/api/blogs` | Published posts (`?category=`, `?limit=`) |
| GET | `/api/blogs/{slug}` | Single post (with body) |
| POST | `/api/contact` | Submit a contact enquiry (validated, throttled 10/min) |
| GET | `/api/health` | Health check |

Course/blog JSON is shaped to match the frontend's original `src/data/data.js`,
so components render identically whether data comes from the API or the bundled
fallback.

## Notes

- `FILESYSTEM_DISK=public` — uploaded images live in `storage/app/public` and are
  served through the `storage` symlink. External image URLs (e.g. Unsplash) are stored
  and returned as-is.
- If the API is unreachable, the React app silently falls back to its bundled static
  data, so the marketing site never breaks.
