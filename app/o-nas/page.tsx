import type { Metadata } from 'next'
import TextReveal from '@/components/ui/TextReveal'
import SectionReveal from '@/components/ui/SectionReveal'
import MagneticButton from '@/components/ui/MagneticButton'
import ProcessSection from '@/components/home/ProcessSection'
import StatsSection from '@/components/home/StatsSection'

export const metadata: Metadata = {
  title: 'O nas — Kavka Coffee',
  description: 'Poznaj historię Kavka Coffee — palarni specialty z Warszawy. Dowiedzieć się, dlaczego palimy małymi partiami i skąd pochodzi nasza kawa.',
}

const values = [
  {
    number: '01',
    title: 'Jakość',
    description: 'Nie kompromitujemy jakości. Każde ziarno jest oceniane przed zakupem, każda partia kontrolowana po paleniu. Tylko kawa, która spełnia nasze standardy, trafia do Ciebie.',
  },
  {
    number: '02',
    title: 'Transparentność',
    description: 'Wiemy, skąd pochodzi każde ziarno. Możemy Ci powiedzieć, jak się nazywa farmer, na jakiej wysokości rosła kawa i jak była przetwarzana. To nie marketing — to nasz standard.',
  },
  {
    number: '03',
    title: 'Pasja',
    description: 'Kawę pijemy nie dlatego, że to nasza praca — ale dlatego, że nie wyobrażamy sobie inaczej. Ta pasja napędza każdą decyzję, którą podejmujemy w palarni.',
  },
]

export default function ONasPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-kavka-brown min-h-[70vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 40% 60%, #2C1508 0%, #0B0B0B 100%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-40 w-full">
          <p className="font-cormorant italic text-kavka-orange text-xl mb-6">
            Kim jesteśmy
          </p>
          <TextReveal
            text="Nasza historia"
            className="text-display font-grotesk text-kavka-white"
            as="h1"
            delay={0.2}
            stagger={0.1}
          />
          <p className="font-grotesk text-kavka-white/50 text-lg mt-8 max-w-xl leading-relaxed">
            Zaczęliśmy od pytania: dlaczego kawa w Polsce smakuje tak źle? Odpowiedź była prosta — ktoś musiał ją dobrze upalić.
          </p>
        </div>
      </div>

      {/* Intro */}
      <section className="bg-kavka-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <SectionReveal delay={0}>
              <p className="font-grotesk text-kavka-black/70 text-lg leading-relaxed">
                Kavka Coffee powstała w 2021 roku z prostej obserwacji: rynek specialty kawy w Polsce rośnie, ale brakuje palarni, która łączy najwyższą jakość z prawdziwą transparentnością. Postanowiliśmy to zmienić.
              </p>
              <p className="font-grotesk text-kavka-black/70 text-lg leading-relaxed mt-6">
                Nasz zespół tworzą ludzie z różnych światów — Q Graderzy, bariści, podróżnicy — których połączyła miłość do jednej rzeczy: dobrej kawy.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.15}>
              <p className="font-grotesk text-kavka-black/70 text-lg leading-relaxed">
                Pracujemy wyłącznie z zaufanymi importerami i wybranymi farmami, z którymi budujemy długoterminowe relacje. Płacimy uczciwe ceny — bo dobra kawa zaczyna się od sprawiedliwego handlu.
              </p>
              <p className="font-grotesk text-kavka-black/70 text-lg leading-relaxed mt-6">
                Palimy małymi partiami, od 5 do 20 kg za razem. To pozwala nam zachować pełną kontrolę nad każdym aspektem procesu i dostarczać kawę w szczytowym momencie świeżości.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-kavka-cream py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <TextReveal
              text="Nasze wartości"
              className="text-heading font-grotesk text-kavka-black"
              as="h2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((val, i) => (
              <SectionReveal key={val.number} delay={i * 0.15}>
                <div>
                  <span className="font-cormorant font-bold text-kavka-orange/30 block mb-4"
                    style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', lineHeight: 1 }}
                  >
                    {val.number}
                  </span>
                  <h3 className="font-grotesk font-bold text-kavka-black text-2xl mb-4">
                    {val.title}
                  </h3>
                  <p className="font-grotesk text-kavka-black/60 text-base leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <ProcessSection />

      {/* Stats */}
      <StatsSection />

      {/* CTA */}
      <section className="bg-kavka-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <SectionReveal>
            <h2 className="text-heading font-grotesk text-kavka-black mb-8">
              Masz pytania?
            </h2>
            <p className="font-grotesk text-kavka-black/60 text-lg mb-10 max-w-md mx-auto">
              Chętnie opowiemy więcej o naszej kawie, procesie palenia i tym, jak trafia ona do Twoich rąk.
            </p>
            <MagneticButton href="mailto:kawa@kavka.pl" variant="primary">
              Napisz do nas →
            </MagneticButton>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
