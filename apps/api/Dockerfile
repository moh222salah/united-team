FROM php:8.4-cli-alpine
RUN apk add --no-cache postgresql-dev git unzip && docker-php-ext-install pdo_pgsql
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
WORKDIR /app
COPY composer.json ./
RUN composer install --no-interaction --no-scripts --prefer-dist
COPY . .
RUN composer dump-autoload --optimize && chmod -R 777 storage bootstrap
EXPOSE 8000
CMD ["sh", "-c", "[ -n \"$APP_KEY\" ] || export APP_KEY=$(php artisan key:generate --show); php artisan migrate --force && php artisan db:seed --force && php artisan serve --host=0.0.0.0 --port=8000"]
