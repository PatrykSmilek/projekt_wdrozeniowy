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

## Technologie

- Frontend: `HTML`, `CSS`, `JavaScript` z prostą warstwą UI i animowanym tłem w `Phaser 3`.
- Backend: `Node.js` z `Express` do obsługi REST API.
- Baza danych: `PostgreSQL` do trwałego przechowywania postępu użytkowników.
- Konteneryzacja: `Docker Compose` do uruchamiania serwera aplikacji i bazy danych razem.
- Przechowywanie: `localStorage` jako dodatkowy mechanizm lokalnego zapisu w przeglądarce.

## Testy automatyczne

W tym projekcie użycie testów automatycznych do:

- sprawdzania endpointów backendu (`GET /api/health`, `GET /api/progress/:username`, `POST /api/progress`)
- walidowania logiki zapisu i wczytywania stanu
- testów end-to-end dla całej aplikacji frontendowej (np. `Playwright` lub `Cypress`)

Frameworkiem jest `Jest` z `Supertest` dla backendu, a `Playwright`/`Cypress` dla testów E2E frontendowych.

W katalogu `backend/tests` testy backendu. Uruchamiane poleceniem:

```bash
cd backend
npm install
npm test
```

## Frontend

Frontend został rozdzielony na:
- `frontend/styles.css` – wszystkie style aplikacji
- `frontend/app.js` – logika gry, zarządzanie stanem oraz połączenie z backendem

Aktualny `index.html` ładuje te pliki zewnętrzne i łączy się z backendem na `http://localhost:3000/api`.
Po zalogowaniu imieniem aplikacja próbuje wczytać postęp z bazy i zapisuje go z powrotem do API.

## Struktura

- `docker-compose.yml` - Postgres + Express w Dockerze
- `backend/Dockerfile` - budowanie obrazu Node
- `backend/server.js` - prosty serwer Express
- `backend/db/init.sql` - inicjalizacja tabeli Postgres
- `backend/package.json` - zależności projektu
