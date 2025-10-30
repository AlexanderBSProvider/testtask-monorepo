#!/usr/bin/env bash
set -e

# Простая функция ожидания БД
echo "Waiting for database at $DB_HOST:$DB_PORT..."

# Подождём PostgreSQL (pg_isready может отсутствовать, используем psql loop fallback)
until pg_isready -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USERNAME" >/dev/null 2>&1; do
  echo "Postgres is unavailable - sleeping 1s"
  sleep 1
done

echo "Postgres is ready."

cd /var/www/html

# Если нет vendor — установим зависимости (на некоторых хостах монтируют vendor из host, поэтому этот шаг безопасен)
if [ ! -d vendor ] || [ ! -f artisan ]; then
  echo "Running composer install..."
  composer install --no-interaction --prefer-dist --optimize-autoloader || true
fi

# Если нет .env — копируем пример и генерируем key
if [ ! -f .env ]; then
  if [ -f .env.example ]; then
    cp .env.example .env
  else
    echo "No .env.example found!"
  fi
  php artisan key:generate
fi

# Run module migrations then regular migrations and seeders.
echo "Running module:migrate (if available)"
php artisan module:migrate || true

echo "Running artisan migrate --force"
php artisan migrate --force || true

echo "Running db:seed"
php artisan db:seed --force || true

# Entry point complete. Starting server...
exec "$@"