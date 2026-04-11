# Kavka Coffee — Instagram Reel Ad (Remotion)

Reklama produktowa Yirgacheffe Naturalna na Instagram Reels (1080×1920, 30fps, 21s).

## Przygotowanie

1. **Dodaj zdjęcie produktu** — zapisz front paczki jako:
   ```
   remotion-ad/public/product-front.jpg
   ```
   (najlepiej widok frontalny z etykietą, wycinaniec — PNG z przezroczystością lub JPG)

2. **Zainstaluj zależności** (jeśli nie zrobione):
   ```bash
   cd remotion-ad
   npm install
   ```

## Podgląd w przeglądarce (Remotion Studio)

```bash
cd remotion-ad
npm run studio
```

## Renderowanie wideo

```bash
cd remotion-ad
npm run render
```

Plik wyjściowy: `remotion-ad/out/kavka-reel.mp4`

## Struktura scen

| Scena | Czas | Opis |
|-------|------|------|
| 1 | 0–2s | Logo intro (KAVKA) |
| 2 | 2–7s | Reveal produktu z animacją |
| 3 | 7–12s | Kraj pochodzenia — ETIOPIA |
| 4 | 12–16s | Nuty smakowe |
| 5 | 16–19s | Tagline |
| 6 | 19–21s | CTA — kavka.pl |
