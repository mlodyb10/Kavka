import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  Img,
  Easing,
} from 'remotion'

// ── Palette ────────────────────────────────────────────────────────────────
const C = {
  black:  '#0B0B0B',
  white:  '#F7F3EE',
  cream:  '#E8E0D5',
  orange: '#D4622A',
  brown:  '#1C0F08',
}

// ── Easing ─────────────────────────────────────────────────────────────────
const outStrong = Easing.bezier(0.23, 1, 0.32, 1)

// ── Grain ──────────────────────────────────────────────────────────────────
const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

// ── Scene timing (frames @ 30fps) ──────────────────────────────────────────
// Scene 1:  0–60   — logo open
// Scene 2: 60–210  — product reveal
// Scene 3: 210–360 — origin / headline
// Scene 4: 360–480 — flavor notes
// Scene 5: 480–570 — tagline
// Scene 6: 570–630 — CTA close

const FLAVORS = ['jagoda', 'kwiat jaśminu', 'truskawka', 'ciemna czekolada']

// ── Helpers ────────────────────────────────────────────────────────────────
function fade(frame: number, inStart: number, inEnd: number, outStart?: number, outEnd?: number) {
  if (outStart !== undefined && outEnd !== undefined) {
    return interpolate(
      frame,
      [inStart, inEnd, outStart, outEnd],
      [0, 1, 1, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: outStrong },
    )
  }
  return interpolate(frame, [inStart, inEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: outStrong,
  })
}

function slideUp(frame: number, start: number, duration = 30) {
  const progress = interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: outStrong,
  })
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * 40}px)`,
  }
}

// ── Scene 1: Brand intro ───────────────────────────────────────────────────
function SceneIntro({ frame }: { frame: number }) {
  const logoOpacity = fade(frame, 10, 40, 50, 60)
  const tagOpacity  = fade(frame, 25, 50, 50, 60)

  return (
    <AbsoluteFill style={{ backgroundColor: C.black, justifyContent: 'center', alignItems: 'center' }}>
      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, backgroundImage: GRAIN,
        opacity: 0.08, mixBlendMode: 'overlay',
      }} />
      {/* Orb */}
      <div style={{
        position: 'absolute', width: 600, height: 600,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${C.orange}22 0%, transparent 70%)`,
        top: '30%', left: '50%', transform: 'translateX(-50%)',
        opacity: logoOpacity,
      }} />
      <div style={{ opacity: logoOpacity, textAlign: 'center' }}>
        <div style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 96, fontWeight: 700, letterSpacing: '0.25em',
          color: C.white, textTransform: 'uppercase',
        }}>
          KAVKA
        </div>
      </div>
      <div style={{
        position: 'absolute', bottom: '36%',
        opacity: tagOpacity,
        fontFamily: 'Cormorant Garamond, serif',
        fontStyle: 'italic', fontSize: 32, color: C.orange, letterSpacing: '0.1em',
      }}>
        specialty coffee
      </div>
    </AbsoluteFill>
  )
}

// ── Scene 2: Product reveal ────────────────────────────────────────────────
function SceneProduct({ frame }: { frame: number }) {
  const localFrame = frame - 60
  const { fps } = useVideoConfig()

  const scaleSpring = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 60 } })
  const productScale = interpolate(scaleSpring, [0, 1], [1.15, 1])
  const productOpacity = fade(frame, 60, 100)

  const labelOpacity = fade(frame, 120, 160)
  const badgeOpacity = fade(frame, 140, 180)

  return (
    <AbsoluteFill style={{ backgroundColor: C.brown }}>
      {/* Radial bg */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse 70% 80% at 50% 60%, #2C1508 0%, #0B0B0B 100%)`,
      }} />
      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, backgroundImage: GRAIN,
        opacity: 0.12, mixBlendMode: 'overlay',
      }} />

      {/* Product image */}
      <div style={{
        position: 'absolute', top: '15%', left: '50%',
        transform: `translateX(-50%) scale(${productScale})`,
        opacity: productOpacity,
        width: 680, height: 820,
      }}>
        <Img
          src={staticFile('product-front.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.8))' }}
        />
      </div>

      {/* Brand label overlay */}
      <div style={{
        position: 'absolute', bottom: '18%', left: 0, right: 0,
        textAlign: 'center', opacity: labelOpacity,
      }}>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 28,
          color: C.orange, letterSpacing: '0.08em', marginBottom: 12,
        }}>
          Etiopia · Yirgacheffe
        </div>
        <div style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 52, fontWeight: 700,
          color: C.white, letterSpacing: '0.06em',
          textTransform: 'uppercase', lineHeight: 1.1,
        }}>
          Yirgacheffe
          <br />
          Naturalna
        </div>
      </div>

      {/* Badge */}
      <div style={{
        position: 'absolute', bottom: '11%', left: '50%',
        transform: 'translateX(-50%)',
        opacity: badgeOpacity,
        backgroundColor: C.orange,
        padding: '10px 28px',
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: 16, fontWeight: 700, letterSpacing: '0.18em',
        color: C.white, textTransform: 'uppercase',
      }}>
        Jasne Palenie · 250g
      </div>
    </AbsoluteFill>
  )
}

// ── Scene 3: Origin headline ───────────────────────────────────────────────
function SceneOrigin({ frame }: { frame: number }) {
  const localFrame = frame - 210

  const bg     = fade(frame, 210, 240, 345, 360)
  const line1  = slideUp(frame, 230)
  const line2  = slideUp(frame, 250)
  const line3  = slideUp(frame, 270)
  const divOp  = fade(frame, 290, 320, 345, 360)

  return (
    <AbsoluteFill style={{ backgroundColor: C.black, justifyContent: 'center', padding: '0 80px' }}>
      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, backgroundImage: GRAIN,
        opacity: 0.1, mixBlendMode: 'overlay',
      }} />
      {/* Large country watermark */}
      <div style={{
        position: 'absolute', right: -40, top: '20%',
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: 220, fontWeight: 700,
        color: `${C.white}08`, lineHeight: 1,
        userSelect: 'none', opacity: bg,
        writingMode: 'vertical-rl',
      }}>
        ETIOPIA
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ ...line1, fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 30, color: C.orange, marginBottom: 16, letterSpacing: '0.06em' }}>
          Kraj Pochodzenia
        </div>
        <div style={{ ...line2, fontFamily: 'Space Grotesk, sans-serif', fontSize: 88, fontWeight: 700, color: C.white, lineHeight: 1, textTransform: 'uppercase', marginBottom: 8 }}>
          ETIOPIA
        </div>
        <div style={{ ...line3, fontFamily: 'Space Grotesk, sans-serif', fontSize: 36, color: `${C.white}70`, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 40 }}>
          1800–2200 m n.p.m.
        </div>

        <div style={{ opacity: divOp, width: 60, height: 1, backgroundColor: C.orange, marginBottom: 28 }} />

        <div style={{
          ...slideUp(frame, 300),
          fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 28,
          color: `${C.white}80`, lineHeight: 1.6, maxWidth: 560,
        }}>
          Kolebka kawy. Miejsce, gdzie wszystko się zaczęło.
        </div>
      </div>
    </AbsoluteFill>
  )
}

// ── Scene 4: Flavor notes ─────────────────────────────────────────────────
function SceneFlavors({ frame }: { frame: number }) {
  const headOpacity  = fade(frame, 365, 395)
  const flavorDelay  = 30

  return (
    <AbsoluteFill style={{ backgroundColor: C.black, justifyContent: 'center', alignItems: 'center' }}>
      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, backgroundImage: GRAIN,
        opacity: 0.1, mixBlendMode: 'overlay',
      }} />
      {/* Orb */}
      <div style={{
        position: 'absolute', width: 800, height: 800, borderRadius: '50%',
        background: `radial-gradient(circle, ${C.orange}15 0%, transparent 65%)`,
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
      }} />

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, padding: '0 80px' }}>
        <div style={{
          opacity: headOpacity,
          fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 28,
          color: C.orange, marginBottom: 48, letterSpacing: '0.08em',
        }}>
          Nuty smakowe
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
          {FLAVORS.map((note, i) => {
            const noteFrame = 390 + i * flavorDelay
            const s = slideUp(frame, noteFrame, 25)
            return (
              <div key={note} style={s}>
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 52, fontWeight: 700,
                  color: i === 0 ? C.white : `${C.white}${80 - i * 15}`,
                  textTransform: 'uppercase', letterSpacing: '0.12em',
                }}>
                  {note}
                </div>
                {i < FLAVORS.length - 1 && (
                  <div style={{
                    width: 4, height: 4, borderRadius: '50%',
                    backgroundColor: C.orange, margin: '8px auto 0',
                    opacity: fade(frame, noteFrame + 10, noteFrame + 25),
                  }} />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </AbsoluteFill>
  )
}

// ── Scene 5: Tagline ──────────────────────────────────────────────────────
function SceneTagline({ frame }: { frame: number }) {
  const line1 = slideUp(frame, 488, 35)
  const line2 = slideUp(frame, 510, 35)
  const lineOp = fade(frame, 535, 560)

  return (
    <AbsoluteFill style={{ backgroundColor: C.brown, justifyContent: 'center', padding: '0 80px' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse 90% 70% at 30% 40%, #2C1508 0%, #0B0B0B 100%)`,
      }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: GRAIN, opacity: 0.12, mixBlendMode: 'overlay' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          ...line1,
          fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 72,
          color: C.white, lineHeight: 1.1, marginBottom: 16,
        }}>
          Kawa, która
        </div>
        <div style={{
          ...line2,
          fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 72,
          color: C.orange, lineHeight: 1.1, marginBottom: 48,
        }}>
          opowiada historię.
        </div>

        <div style={{ opacity: lineOp, width: 80, height: 1, backgroundColor: `${C.white}30`, marginBottom: 28 }} />

        <div style={{
          ...slideUp(frame, 545, 25),
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 22, color: `${C.white}60`,
          letterSpacing: '0.08em', textTransform: 'uppercase',
        }}>
          Specialty · Małe Partie · Warszawa
        </div>
      </div>
    </AbsoluteFill>
  )
}

// ── Scene 6: CTA close ────────────────────────────────────────────────────
function SceneCTA({ frame }: { frame: number }) {
  const bg     = fade(frame, 570, 600)
  const logo   = slideUp(frame, 585, 30)
  const url    = slideUp(frame, 605, 25)
  const badge  = slideUp(frame, 615, 25)

  return (
    <AbsoluteFill style={{ backgroundColor: C.black, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: GRAIN, opacity: 0.1, mixBlendMode: 'overlay' }} />
      <div style={{
        position: 'absolute', width: 700, height: 700, borderRadius: '50%',
        background: `radial-gradient(circle, ${C.orange}20 0%, transparent 70%)`,
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        opacity: bg,
      }} />

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{
          ...logo,
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 110, fontWeight: 700,
          color: C.white, letterSpacing: '0.2em', textTransform: 'uppercase',
          lineHeight: 1,
        }}>
          KAVKA
        </div>
        <div style={{
          ...url,
          fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 30,
          color: C.orange, letterSpacing: '0.12em', marginTop: 16,
        }}>
          kavka.pl
        </div>

        <div style={{
          ...badge,
          marginTop: 56,
          display: 'inline-block',
          border: `1px solid ${C.white}30`,
          padding: '14px 40px',
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 16, fontWeight: 600,
          color: `${C.white}80`, letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}>
          @kavkacoffee
        </div>
      </div>
    </AbsoluteFill>
  )
}

// ── Main composition ──────────────────────────────────────────────────────
export function KavkaAd() {
  const frame = useCurrentFrame()

  return (
    <AbsoluteFill style={{ backgroundColor: C.black, fontFamily: 'Space Grotesk, sans-serif' }}>
      {/* Scene 1: 0–60 */}
      {frame < 65 && <SceneIntro frame={frame} />}

      {/* Scene 2: 60–215 */}
      {frame >= 55 && frame < 215 && <SceneProduct frame={frame} />}

      {/* Scene 3: 210–365 */}
      {frame >= 205 && frame < 365 && <SceneOrigin frame={frame} />}

      {/* Scene 4: 360–485 */}
      {frame >= 355 && frame < 485 && <SceneFlavors frame={frame} />}

      {/* Scene 5: 480–575 */}
      {frame >= 475 && frame < 575 && <SceneTagline frame={frame} />}

      {/* Scene 6: 570–630 */}
      {frame >= 565 && <SceneCTA frame={frame} />}
    </AbsoluteFill>
  )
}
