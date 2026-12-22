#!/bin/sh
# Boot do contêiner: migrações e, na demonstração, dados novos a cada subida.
set -e
php artisan config:cache
php artisan migrate --force
if [ "$APP_DEMO" = "true" ]; then
    php artisan demo:reset
fi
chown -R www-data:www-data storage bootstrap/cache
exec "$@"
