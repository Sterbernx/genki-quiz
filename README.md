# Genki Studio (単語帳) — Fiszki i Quiz L1–L3

Lekka, w 100% statyczna aplikacja webowa do nauki wszystkich **170 słówek** z podręcznika **Genki I (Lekcje 1–3)**. Zero budowania, zero zależności — gotowa do wrzucenia na GitHub Pages w minutę.

## Co ma w środku

- **Pełna baza 170 słówek z Genki L1–L3** (kana, kanji, romaji, tłumaczenia PL + EN, oznaczenia słówek z dialogów `★` oraz uwagi gramatyczne i grupy czasowników U / Ru / nieregularne).
- **Fiszki (Flashcards)** — obracanie kart (`Spacja`), ocenianie (`1` Powtórz / `2` Znam), pieczątka `済` na opanowanych słówkach, tasowanie, kierunek `JP → Znaczenie` lub `Znaczenie → JP`, syntezator wymowy (`ja-JP`, klawisz `A`).
- **Quiz (3 tryby)**:
  - **Test A / B / C / D** (podchwytliwe opcje dobierane z tej samej kategorii + skróty `1–4`),
  - **Wpisywanie (Romaji / Kana)** (akceptuje hiraganę, katakanę, kanji oraz warianty romaji typu `sensei`/`sensee`, `koukou`/`kookoo`),
  - **Dopasuj pary (Sprint)** — 6 par na czas.
  - Po zakończeniu quizu jednym kliknięciem powtórzysz tylko błędne słówka (dodają się automatycznie do listy „Do powtórki”).
- **Słownik i Postępy** — wyszukiwarka po kana, kanji, romaji, PL i EN + szybkie odsłuchiwanie i zmiana statusu opanowania.
- **Przełącznik tłumaczeń `PL / PL+EN / EN`**, 3 tryby zapisu (**`Kana` / `Z furiganą` / `Samo Kanji`**), ukrywanie Romaji, jasny motyw papierowy i ciemny motyw nocny. Postęp zapisuje się w `localStorage` przeglądarki.

## Jak wrzucić na GitHub Pages i wysłać link bratu

1. Wejdź na [github.com/new](https://github.com/new) i stwórz nowe publiczne repozytorium (np. `genki-quiz`).
2. Wrzuć zawartość tego folderu (`index.html`, `styles.css`, `data.js`, `app.js`, `README.md`) — możesz po prostu kliknąć **uploading an existing file** w przeglądarce lub wypchnąć przez git:
   ```bash
   git init
   git add .
   git commit -m "Dodaj apke Genki L1-L3"
   git branch -M main
   git remote add origin https://github.com/TWOJ_NICK/genki-quiz.git
   git push -u origin main
   ```
3. W repozytorium wejdź w **Settings → Pages**.
4. W sekcji **Build and deployment** wybierz:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → kliknij **Save**.
5. Po ok. 30–60 sekundach pod adresem `https://TWOJ_NICK.github.io/genki-quiz/` działa gotowa apka, którą można wysłać bratu (działa super na telefonie i komputerze).
