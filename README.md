# Shadow Access - Backend Express + Postgres
## Uruchamianie

1. Wejdź do katalogu projektu:

```bash
cd d:\Sources\projekt_wdrozeniowy
```

2. Uruchom Docker Compose:

```bash
docker-compose up --build
```

3. API będzie dostępne pod:

- `http://localhost:3000/api/health`
- `http://localhost:3000/api/progress/:username`
- `http://localhost:3000/api/progress`
- `http://localhost:3000/api/users`

## Przykładowe zapytania

```bash
curl http://localhost:3000/api/health

curl -X POST http://localhost:3000/api/progress \
  -H "Content-Type: application/json" \
  -d '{"username":"adam","security_score":50,"currentScreen":"screen-good"}'

curl http://localhost:3000/api/progress/adam
```

## Frontend

Aktualny `index.html` łączy się z backendem na `http://localhost:3000/api`.
Po zalogowaniu imieniem aplikacja próbuje wczytać postęp z bazy i zapisuje go z powrotem do API.

## Struktura

- `docker-compose.yml` - Postgres + Express w Dockerze
- `backend/Dockerfile` - budowanie obrazu Node
- `backend/server.js` - prosty serwer Express
- `backend/db/init.sql` - inicjalizacja tabeli Postgres
- `backend/package.json` - zależności projektu
