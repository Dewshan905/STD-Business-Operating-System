#!/usr/bin/env sh
set -eu

BACKUP_DIR="${BACKUP_DIR:-/backups}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"
pg_dump "$DATABASE_URL" > "$BACKUP_DIR/std-business-$TIMESTAMP.sql"
find "$BACKUP_DIR" -type f -name "std-business-*.sql" -mtime +14 -delete

