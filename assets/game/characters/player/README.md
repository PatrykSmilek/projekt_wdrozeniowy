# Postać gracza

Animacje są wczytywane z folderów:

- `assets/game/characters/player/Running/east/frame_000.png` itd.
- `assets/game/characters/player/Running/west/frame_000.png` itd.
- `assets/game/characters/player/Idle/south/frame_000.png` itd.
- `assets/game/characters/player/Idle/east/frame_000.png` itd.

Wymagania:

- PNG z przezroczystym tłem
- pliki nazwane `frame_000.png`, `frame_001.png` itd.
- osobne foldery `east` (ruch w prawo) i `west` (ruch w lewo) w `Running`
- `Idle/south` jest pozą startową i końcową, a `Idle/east` jest zapasową pozą bezruchu
- numeracja klatek zaczyna się od zera

Gra wykrywa klatki automatycznie, sortuje je numerycznie i odtwarza odpowiedni kierunek ruchu. Podczas postoju odtwarza `Idle/south`; podczas ruchu w prawo lub lewo odpowiednią animację `Running`. Obrazy są skalowane do rozmiaru postaci w grze.
