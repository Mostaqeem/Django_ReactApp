#!/bin/sh
# wait-for-db.sh

set -e

host="$1"
shift
port="$1"
shift

echo "Waiting for MySQL at $host:$port..."

while ! nc -z "$host" "$port"; do
  sleep 1
done

echo "MySQL is up - executing command: $@"
exec "$@"