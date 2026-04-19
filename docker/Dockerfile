# syntax=docker/dockerfile:1.6
# Multi-stage image for Django + Inertia + Vite.
# Targets:
#   - dev  : runserver, full source mounted at runtime
#   - prod : gunicorn, with built frontend baked in

# ---------- Frontend build (prod only) ----------
FROM node:20-alpine AS frontend
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund || npm install --no-audit --no-fund
COPY . .
RUN npm run build

# ---------- Python base ----------
FROM python:3.12-slim AS py-base
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends \
        build-essential libpq-dev curl \
    && rm -rf /var/lib/apt/lists/*
COPY requirements.txt ./
RUN pip install -r requirements.txt psycopg2-binary

# ---------- Dev target ----------
FROM py-base AS dev
ENV DJANGO_SETTINGS_MODULE=myproject.settings
EXPOSE 8000
# Source is mounted via docker-compose for live reload.
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]

# ---------- Prod target ----------
FROM py-base AS prod
ENV DJANGO_SETTINGS_MODULE=myproject.settings
RUN pip install gunicorn

# App source
COPY . .
# Built frontend assets
COPY --from=frontend /app/static/dist ./static/dist

# Entrypoint: migrate + collectstatic, then exec CMD
COPY docker/entrypoint.prod.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

RUN useradd --system --create-home --shell /bin/bash app \
    && mkdir -p /app/staticfiles /app/media \
    && chown -R app:app /app
USER app

EXPOSE 8000
ENTRYPOINT ["/entrypoint.sh"]
CMD ["gunicorn", "myproject.wsgi:application", \
     "--bind", "0.0.0.0:8000", \
     "--workers", "3", \
     "--access-logfile", "-", \
     "--error-logfile", "-"]
