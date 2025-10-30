FROM php:8.3-cli

# Установим системные зависимости, git, unzip, libpq-dev и nodejs (для npm, laravel-mix если нужно)
RUN apt-get update && apt-get install -y \
    git unzip zip curl libpq-dev build-essential gnupg ca-certificates \
    wget procps \
    && rm -rf /var/lib/apt/lists/*

# Установим node (для npm) — используем NodeSource
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
 && apt-get install -y nodejs

# Установим Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Создаём временный laravel проект в момент билда (если директория пустая)
# Используем composer create-project чтобы получить базовый Laravel skeleton.
# После этого мы скопируем наши модульные файлы в /var/www/html/Modules
RUN composer create-project --prefer-dist laravel/laravel /var/www/html temp && rm -rf /var/www/html/* || true

# Установим nwidart/laravel-modules (пакет для модульной архитектуры)
# Выполним в контейнере на этапе билда (скорее всего это займет время)
RUN composer require nwidart/laravel-modules --no-interaction || true

# Установим дополнительные зависимости composer, если нужны — можно расширять
# Кэшируем установку vendor по мере возможности, но мы монтируем ./backend/vendor в docker-compose для удобства разработки

# Копируем локальные файлы (Modules, docker scripts, .env.example)
COPY . /var/www/html

# Установим права
RUN chown -R www-data:www-data /var/www/html || true \
    && chmod -R 755 /var/www/html || true

EXPOSE 8000

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]