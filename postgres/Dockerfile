# PostgreSQL 15 configurado con soporte LATIN9 (ISO-8859-15) y md5 para PHP 5.2
FROM postgres:15-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends locales \
    && sed -i '/es_ES.ISO-8859-15/s/^# //g' /etc/locale.gen \
    && sed -i '/en_US.ISO-8859-15/s/^# //g' /etc/locale.gen \
    && locale-gen \
    && rm -rf /var/lib/apt/lists/*
