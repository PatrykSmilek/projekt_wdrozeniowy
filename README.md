# Shadow Access – Strażnik Infrastruktury

Interaktywna gra edukacyjna o cyberbezpieczeństwie fizycznym i cyfrowym ze ścieżkami dla personelu spoza IT oraz zespołów IT/DevOps, animowanym paskiem postępu w `Phaser 3` oraz zapisem postępu w bazie `PostgreSQL`.

## Uruchamianie (Docker Compose)

1. Z katalogu głównego projektu uruchom kontenery:

```bash
docker compose up --build -d
```

2. Otwórz grę w przeglądarce:

- Gra: `http://localhost:3000`
- Healthcheck API: `http://localhost:3000/api/health`
- Asset manifest lochu: `http://localhost:3000/api/game-assets`
- Postęp użytkownika: `http://localhost:3000/api/progress/:username` (`GET`) oraz `http://localhost:3000/api/progress` (`POST`)
- Lista graczy: `http://localhost:3000/api/users`

3. Zatrzymanie kontenerów:

```bash
docker compose down
```

## Przykładowe zapytania API

```bash
curl http://localhost:3000/api/health

curl -X POST http://localhost:3000/api/progress \
  -H "Content-Type: application/json" \
  -d '{"username":"adam","security_score":50,"currentScreen":"screen-scenario","track":"it","currentLevel":1,"currentQuestion":2,"currentStep":0}'

curl http://localhost:3000/api/progress/adam
```

## Technologie

- **Frontend:** `HTML`, `CSS`, natywne moduły ES (`JavaScript`) bez bundlera oraz `Phaser 3` (tło, animacje postaci w lochu i efekty wizualne).
- **Backend:** `Node.js` + `Express` obsługujący REST API oraz serwujący statyczny frontend.
- **Baza danych:** `PostgreSQL 15` do trwałego przechowywania postępu użytkowników (`localStorage` pełni rolę lokalnego zapisu pomocniczego i trybu gościa).
- **Konteneryzacja:** `Docker Compose` uruchamiający bazę danych (z `healthcheck`) oraz serwer aplikacji.

## Struktura projektu

```text
projekt_wdrozeniowy/
├─ docker-compose.yml
├─ README.md
├─ frontend/                      # pliki statyczne serwowane do przeglądarki
│  ├─ index.html
│  ├─ css/style.css
│  ├─ assets/game/                # klatki animacji postaci oraz opcjonalne tło lochu
│  └─ js/
│     ├─ main.js                  # punkt wejścia i bindowanie akcji UI
│     ├─ game.js                  # przebieg rozgrywki, logowanie i synchronizacja stanu
│     ├─ state.js                 # stan sesji i serializacja postępu
│     ├─ ui.js                    # operacje na DOM, modal logowania i powiadomienia
│     ├─ api.js                   # komunikacja z /api/progress i localStorage
│     ├─ background.js            # inicjalizacja Phasera i most do sceny tła
│     ├─ scenes/BackgroundScene.js
│     └─ data/                    # scenariusze i pytania rozdzielone od logiki
│        ├─ index.js
│        ├─ levels-nonit.js
│        └─ levels-it.js
└─ backend/
   ├─ Dockerfile
   ├─ package.json
   ├─ db/init.sql                 # schemat tabeli user_progress
   ├─ src/
   │  ├─ server.js                # migracja schematu i uruchomienie serwera HTTP
   │  ├─ app.js                   # konfiguracja Express i statycznych zasobów
   │  ├─ db.js                    # pula połączeń PostgreSQL i ensureSchema()
   │  └─ routes/
   │     ├─ assets.js             # GET /api/game-assets
   │     └─ progress.js           # GET/POST /api/progress, GET /api/users
   └─ tests/
      └─ progress.test.js         # testy API (Jest + Supertest)
```

## Grafika lochu i postaci

Dolny pasek lochu i postać są renderowane w scenie `BackgroundScene` (`Phaser 3`) i przesuwają się wraz ze zdobywanymi punktami:

- Animacje postaci są wykrywane automatycznie przez `/api/game-assets` z folderów `frontend/assets/game/characters/player/Running/{east,west}/frame_*.png` oraz `Idle/{south,east}/frame_*.png` (opcjonalnie arkusz `walk.png` o klatkach `64 × 64 px`).
- Opcjonalne tło lochu można umieścić pod ścieżką `frontend/assets/game/dungeon/background.png` (zalecane proporcje ok. `1920 × 112 px`); w razie braku pliku rysowane jest proceduralne tło zastępcze.

## Testy automatyczne

Testy jednostkowe/integracyjne backendu (`Jest` + `Supertest`):

```bash
cd backend
npm ci
npm test
```
