# Shadow Access – Strażnik Infrastruktury

Interaktywna gra edukacyjna o cyberbezpieczeństwie fizycznym i cyfrowym ze ścieżkami dla personelu spoza IT oraz zespołów IT/DevOps, animowanym paskiem postępu w `Phaser 3` oraz bazą `PostgreSQL` z analityką wyników i skuteczności za pierwszym razem.

## Uruchamianie (Docker Compose)

1. Skopiuj `.env.example` do `.env` i ustaw własne hasło bazy danych (`POSTGRES_PASSWORD`, wymagane do uruchomienia kontenerów) oraz klucz administracyjny API (`ADMIN_API_KEY`):

```bash
cp .env.example .env
```

*(W PowerShell: `Copy-Item .env.example .env`)*

2. Z katalogu głównego projektu uruchom kontenery:

```bash
docker compose up --build -d
```

3. Dostępne usługi:

- **Gra:** `http://localhost:3000`
- **Adminer (przeglądarkowy podgląd bazy PostgreSQL):** `http://localhost:8080`
- **PostgreSQL (lokalnie dla DBeaver / `psql`):** `127.0.0.1:5432`
- **Healthcheck API:** `http://localhost:3000/api/health`
- **Podsumowanie pojedynczego gracza (JSON):** `http://localhost:3000/api/summary/:username?track=nonIT`
- **Podsumowanie graczy (JSON, wymaga `X-Admin-Key`):** `http://localhost:3000/api/users`
- **Statystyki trudności pytań (JSON, wymaga `X-Admin-Key`):** `http://localhost:3000/api/question-stats`

4. Zatrzymanie kontenerów:

```bash
docker compose down
```

## Dostęp techniczny do wyników graczy i statystyk

Baza danych przechowuje konta graczy w tabeli `users` (z kaskadowym usuwaniem `ON DELETE CASCADE`), postęp osobno dla każdej ścieżki w `user_progress` (klucz `username + track` oraz numer podejścia `run_number`) oraz pełny dziennik wszystkich klikniętych odpowiedzi w `answer_attempts`, na podstawie których widoki SQL wyliczają **skuteczność za pierwszym razem** i **liczbę błędnych prób**. Usunięcie wiersza w `users` (w Adminerze lub przez `DELETE /api/users/:username` z nagłówkiem `X-Admin-Key`) automatycznie usuwa cały postęp i próby danego gracza.

### 1. Przez przeglądarkę (Adminer – `http://localhost:8080`)
- **System:** `PostgreSQL`
- **Serwer:** `db`
- **Użytkownik / Hasło / Baza danych:** zgodnie z wartościami ustawionymi w lokalnym pliku `.env` (plik `.env` jest ignorowany przez Git)

Po zalogowaniu wybierz w menu po lewej jeden z gotowych widoków (z możliwością eksportu do CSV):
- **`v_player_summary`** — lista graczy ze ścieżką (`nonIT` / `it`), bieżącym i najlepszym wynikiem (`security_score`, `best_score`, `max_score`), flagą ukończenia (`completed`), liczbą podjętych decyzji (`decisions_attempted`), liczbą i procentem trafień za 1. razem (`first_try_correct`, `first_try_accuracy_pct`) oraz sumą błędów (`wrong_attempts`).
- **`v_question_stats`** — zestawienie wszystkich pytań/kroków z liczbą graczy, skutecznością za 1. razem (`first_try_accuracy_pct`) i łączną liczbą pomyłek (wskazuje najtrudniejsze zagadnienia).

### 2. Przez terminal (`psql` wewnątrz kontenera)

```bash
docker exec shadow_access_db psql -U shadow -d shadow_access -c "SELECT username, track, best_score, max_score, completed, first_try_accuracy_pct, wrong_attempts FROM v_player_summary;"

docker exec shadow_access_db psql -U shadow -d shadow_access -c "SELECT * FROM v_question_stats;"
```

## Przykładowe zapytania API

```bash
curl http://localhost:3000/api/health
curl "http://localhost:3000/api/progress/adam?track=it"
curl "http://localhost:3000/api/summary/adam?track=nonIT"
curl -H "X-Admin-Key: TWOJ_KLUCZ_ADMINA" http://localhost:3000/api/users
curl -H "X-Admin-Key: TWOJ_KLUCZ_ADMINA" http://localhost:3000/api/question-stats
curl -X DELETE -H "X-Admin-Key: TWOJ_KLUCZ_ADMINA" http://localhost:3000/api/users/adam
```

## Technologie

- **Frontend:** `HTML`, `CSS`, natywne moduły ES (`JavaScript`) bez bundlera oraz `Phaser 3` (tło, animacje postaci w lochu i efekty wizualne).
- **Backend:** `Node.js` + `Express` obsługujący REST API oraz serwujący statyczny frontend.
- **Baza danych:** `PostgreSQL 15` z tabelami `users`, `user_progress`, `answer_attempts` i widokami analitycznymi `v_player_summary`, `v_question_stats`.
- **Konteneryzacja:** `Docker Compose` (`db` + `app` + `adminer`).

## Struktura projektu

```text
projekt_wdrozeniowy/
├─ docker-compose.yml
├─ .env.example
├─ README.md
├─ frontend/
│  ├─ index.html
│  ├─ css/style.css
│  ├─ assets/game/
│  └─ js/
│     ├─ main.js
│     ├─ game.js
│     ├─ state.js
│     ├─ ui.js
│     ├─ api.js
│     ├─ background.js
│     ├─ scenes/BackgroundScene.js
│     └─ data/
│        ├─ index.js
│        ├─ levels-nonit.js
│        └─ levels-it.js
└─ backend/
   ├─ Dockerfile
   ├─ package.json
   ├─ playwright.config.js
   ├─ db/init.sql
   ├─ src/
   │  ├─ server.js
   │  ├─ app.js
   │  ├─ db.js
   │  ├─ middleware/
   │  │  └─ adminAuth.js
   │  └─ routes/
   │     ├─ assets.js
   │     ├─ progress.js
   │     └─ attempts.js
   ├─ e2e/
   │  ├─ start-test-server.js
   │  └─ game.spec.js
   └─ tests/
      ├─ helpers/testDb.js
      ├─ progress.test.js
      ├─ frontend.test.js
      ├─ db.integration.test.js
      └─ docker.smoke.test.js
```

## Testy automatyczne

Z katalogu `backend` dostępne są następujące poziomy testów:

```bash
cd backend
npm ci

# 1. Testy jednostkowe, kontrakt HTTP oraz kontrakt HTML <-> JS DOM (bez bazy danych)
npm test

# 2. Testy integracyjne API + PostgreSQL (używa bazy shadow_access_test z Dockera lub wbudowanego silnika PostgreSQL PGlite)
npm run test:db

# 3. Testy End-to-End w przeglądarce Chromium (Playwright; jednorazowo: npx playwright install chromium)
npm run test:e2e

# 4. Pełny zestaw (unit + contract + PostgreSQL integration + Playwright E2E)
npm run test:all

# 5. Test dymny uruchomionego stosu Docker Compose (po `docker compose up --build -d`)
npm run test:smoke
```
