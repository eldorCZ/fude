# Fude

Česká aplikace na nácvik psaní japonštiny: hiragana, katakana, slovíčka a kandži s kontrolou tahů.

## Přidání lekce

1. Nový řádek v `lessons.js`.
2. Chybějící slova doplnit na konec seznamu v `tools/build_data.py`, spustit ho z kořene (potřebuje `pyopenjtalk`, ffmpeg a KanjiVG v `tools/kanjivg`).
3. Obrázky nových slov do `pics.js`, mnemotechniky do `MN` v `app.js`.
4. `python3 tools/bump.py` a commit.

## Licence dat

- Tahy (`data.js`): [KanjiVG](https://kanjivg.tagaini.net), Ulrich Apel, CC BY-SA 3.0
- Hlas (`audio.js`): Open JTalk, HTS Voice „Mei“, Nagoya Institute of Technology, CC BY 3.0
- Písma: Dela Gothic One, Klee One, Zen Maru Gothic, SIL Open Font License 1.1
