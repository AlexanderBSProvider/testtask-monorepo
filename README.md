````markdown
```markdown
# Full-Stack Test Task — Monorepo (Laravel Modules + Nx Angular)

Кратко: это минимальная runnable-шаблонная монорепо-структура: backend (Laravel + nwidart modules) и frontend (Nx + Angular). Всё запускается через Docker Compose.

Структура:
- /backend — Laravel app и Modules/Courses
- /frontend — Nx workspace с apps/web и libs/shared/data-access
- docker-compose.yml — db + api + web

Пререквизиты:
- Docker (Desktop) — рекомендовано 4+ GB RAM, 2+ CPU
- Docker Compose (v2 встроен в современный Docker)
- Node/npm и Composer НЕ требуются локально — всё выполняется внутри контейнеров

Быстрый запуск (всё одной командой):
1) Склонируйте/создайте репо и поместите файлы в структуру, как указано.
2) Запустите:
```
docker compose up --build
```

Что происходит:
- Сборка образов backend и frontend выполняется (может занять несколько минут).
- Postgres запускается.
- Backend ждёт доступности базы, затем запускает composer install (при необходимости), генерирует .env из .env.example, выполняет миграции и сиды (включая модульные миграции).
- Frontend запускает nx serve (Angular dev server) на 0.0.0.0:8080.

URL:
- Frontend: http://localhost:8080
- Backend API: http://localhost:8000

Проверка API (curl):
- Создать курс:
```
curl -X POST http://localhost:8000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"My Course","description":"Desc","price":100,"status":"draft","category_id":1}'
```

- Обновить курс:
```
curl -X PATCH http://localhost:8000/api/courses/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"New title"}'
```

Полезные команды для отладки:
- Смотреть логи api:
```
docker compose logs -f api
```

- Открыть shell в контейнер api:
```
docker compose exec api bash
# внутри:
php artisan migrate:status
php artisan tinker
```

- Если порт занят: измените порты в docker-compose.yml (api: "8000:8000", web: "8080:8080").

Примечания и доп. задачи:
- Это минимальная версия, достаточная для демонстрации архитектуры (Service/Repository, nwidart modules, typed API client, Signals).
- Для production: заменить встроенный artisan serve на php-fpm + nginx, добавить HTTPS, учитывать конфигурации CORS и CSRF, настроить persistent volumes для storage, настроить user/group вместо www-data в сборках и т.д.
- Дополнительные улучшения: GET /api/courses/{id}, list endpoints, аутентификация (Sanctum), клиентский кеш/стейт, e2e тесты.

Если хотите, я могу:
- Сгенерировать git-подготовленные commit-пакеты (последовательность коммитов с сообщениями),
- Добавить GET /api/courses/{id} и реальную загрузку на фронтенде,
- Подготовить CI конфиг (GitHub Actions) для сборки и smoke-test.
```
````