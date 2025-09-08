#!/bin/sh
# backend/startup.sh

# Wait for database to be ready (if you have wait-for-db.sh)
# ./wait-for-db.sh db 3306

# Run database migrations
python manage.py migrate --noinput

# Collect static files
python manage.py collectstatic --noinput

# Start the application server (Gunicorn for production)
# python manage.py runserver 0.0.0.0:8000
exec gunicorn backend.wsgi:application --bind 0.0.0.0:8000 --workers 3