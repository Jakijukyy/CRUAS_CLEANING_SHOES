#!/bin/sh
set -e

PORT="${PORT:-8080}"
echo "==> Starting CRUAS backend on port ${PORT}..."

# --- Apache port config ---
echo "Listen ${PORT}" > /etc/apache2/ports.conf
sed -i "s/<VirtualHost \*:80>/<VirtualHost *:${PORT}>/" /etc/apache2/sites-available/000-default.conf

# --- Storage folders ---
mkdir -p storage/logs \
         storage/framework/cache/data \
         storage/framework/sessions \
         storage/framework/views \
         storage/app/public

chown -R www-data:www-data storage bootstrap/cache
chmod -R 775 storage bootstrap/cache

# --- public/storage symlink ---
rm -rf public/storage
ln -s /var/www/html/storage/app/public /var/www/html/public/storage

# --- Generate APP_KEY jika belum ada ---
if [ -z "$APP_KEY" ]; then
    echo "==> Generating APP_KEY..."
    php artisan key:generate --force
fi

# --- Tunggu DB lalu migrate ---
echo "==> Waiting for database..."
MAX=20
i=0
until php artisan migrate --force 2>&1; do
    i=$((i+1))
    if [ "$i" -ge "$MAX" ]; then
        echo "==> Migration failed after ${MAX} attempts, continuing anyway."
        break
    fi
    echo "==> DB not ready, retry $i/${MAX} in 3s..."
    sleep 3
done

# --- Cache untuk performa ---
php artisan config:cache  || true
php artisan route:cache   || true
php artisan view:cache    || true

echo "==> Starting Apache..."
exec apache2-foreground