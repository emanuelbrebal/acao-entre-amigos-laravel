# Front: build do Vite
FROM node:22-bookworm-slim AS front
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# App: PHP 8.3 (pacotes do Ubuntu 24.04) + Apache
FROM ubuntu:24.04
RUN apt-get update \
    && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
        ca-certificates apache2 libapache2-mod-php8.3 php8.3-cli php8.3-pgsql php8.3-mbstring \
        php8.3-xml php8.3-curl php8.3-zip php8.3-opcache unzip \
    && rm -rf /var/lib/apt/lists/* \
    && : > /etc/apache2/ports.conf \
    && a2dissite 000-default
COPY docker/apache.conf /etc/apache2/sites-enabled/app.conf
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
WORKDIR /app
COPY composer.json composer.lock ./
RUN COMPOSER_ALLOW_SUPERUSER=1 composer install --no-dev --no-scripts --no-autoloader --prefer-dist --no-interaction
COPY . .
COPY --from=front /app/public/build public/build
RUN COMPOSER_ALLOW_SUPERUSER=1 composer dump-autoload --no-dev --optimize \
    && mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

ENV PORT=8080
EXPOSE 8080
RUN chmod +x docker/entrypoint.sh
ENTRYPOINT ["/app/docker/entrypoint.sh"]
CMD ["apache2ctl", "-D", "FOREGROUND"]
