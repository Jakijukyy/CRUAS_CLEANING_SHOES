#!/bin/sh
set -e

PORT="${PORT:-8080}"
echo "Starting Apache on port ${PORT}..."

echo "Listen ${PORT}" > /etc/apache2/ports.conf
sed -i "s/<VirtualHost \*:80>/<VirtualHost *:${PORT}>/" /etc/apache2/sites-available/000-default.conf

mkdir -p storage/logs storage/framework/cache/storage storage/framework/sessions storage/framework/views storage/app/public

rm -rf public/storage
ln -s ../storage/app/public public/storage

echo "Waiting for database & migrating..."
i=0
until php artisan migrate --force; do
    i=$((i+1))
    if [ "$i" -ge 15 ]; then
        echo "Migration failed after retries."
        break
    fi
    echo "Retrying in 3s... ($i)"
    sleep 3
done

php artisan config:cache || true
php artisan route:cache || true

exec apache2-foreground