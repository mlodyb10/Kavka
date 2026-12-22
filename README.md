# Kavka Coffee

Strona warszawskiej palarni kawy specialty: katalog kaw z filtrami i profilem smaku, blog oraz strona „O nas”.

**Na żywo:** https://kavka-chi.vercel.app

## Technologie

Next.js, React, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, Remotion (film reklamowy)

## Uruchomienie

```bash
npm install
npm run dev
```

Strona działa pod http://localhost:3000.

## Gdzie co jest

| Co | Miejsce |
|---|---|
| Dane (kawy, wpisy) | `lib/data.ts` |
| Strona główna, kawy, blog, o nas | `app/` |
| Sekcje strony głównej | `components/home/` |
| Karta kawy, filtry, profil smaku | `components/coffee/` |
| Film reklamowy (osobny projekt Remotion) | `remotion-ad/` |

Film reklamowy:

```bash
cd remotion-ad
npm install
npm run render
```

Gotowy plik trafia do `remotion-ad/out/kavka-reel.mp4`.
