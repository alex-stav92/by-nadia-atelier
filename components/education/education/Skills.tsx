import { AtelierImage, pexels } from './AtelierImage';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const skills = [
  'Работа на швейном оборудовании',
  'Подбор тканей и материалов',
  'Снятие мерок',
  'Работа с выкройками',
  'Раскрой ткани',
  'Основные и сложные швейные операции',
  'Обработка изделий',
  'Пошив готовой одежды',
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Чему вы научитесь"
          title="Навыки, которые остаются с вами"
          lead="Программа построена вокруг практики — от знакомства с оборудованием до пошива готового изделия."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-2xl border border-border/70">
              <div className="relative min-h-[280px] w-full lg:min-h-[560px]">
                <AtelierImage
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  photo={{
                    src: pexels('7775472', 900, 1200),
                    alt: 'Разметка ткани мелом при работе с выкройкой',
                    width: 900,
                    height: 1200,
                  }}
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-6 pt-16">
                <p className="font-serif text-lg text-background">
                  От мерки до готового изделия
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-8">
            <Reveal delay={120} className="sm:col-span-2">
              <div className="grid h-full grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 sm:grid-cols-2">
                {skills.map((s, i) => (
                  <div
                    key={s}
                    className="group bg-card p-6 transition-colors duration-300 hover:bg-secondary/60"
                  >
                    <span className="font-serif text-xs tracking-[0.15em] text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-3 font-serif text-lg leading-snug text-foreground">
                      {s}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative h-full overflow-hidden rounded-2xl border border-border/70">
                <div className="relative min-h-[220px] w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    photo={{
                      src: pexels('4614201', 700, 700),
                      alt: 'Нитки и материалы для подбора тканей',
                      width: 700,
                      height: 700,
                    }}
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={280}>
              <div className="relative h-full overflow-hidden rounded-2xl border border-border/70">
                <div className="relative min-h-[220px] w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    photo={{
                      src: pexels('7998223', 700, 700),
                      alt: 'Работа с выкройкой и тканью на рабочем столе',
                      width: 700,
                      height: 700,
                    }}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
