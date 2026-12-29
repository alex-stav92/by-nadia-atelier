import { AtelierImage, pexels } from './AtelierImage';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FBF0EF] pt-24 md:pt-32">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
                ByNadia Education · Ставрополь
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 font-serif text-4xl leading-[1.1] text-foreground md:text-6xl lg:text-[3.6rem]">
                Искусство шить — от первых стежков до собственных изделий
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Обучение швейному мастерству в ByNadia. Осваивайте профессию,
                развивайте навыки и создавайте вещи своими руками под
                руководством опытных мастеров.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#directions"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-sm font-medium tracking-wide text-accent-foreground transition-all duration-300 hover:bg-accent/90 hover:shadow-[0_10px_30px_-12px_rgba(150,90,60,0.6)]"
                >
                  Выбрать обучение
                </a>
                <a
                  href="#about"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/20 px-8 text-sm font-medium tracking-wide text-foreground transition-colors duration-300 hover:border-foreground/50"
                >
                  О школе
                </a>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground/80">
                С нуля · Мастерство · Индивидуально
              </p>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border/70">
              <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
                <AtelierImage
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  photo={{
                    src: pexels('4622205', 1200, 1500),
                    alt: 'Руки мастера за швейной машиной в ателье ByNadia',
                    width: 1200,
                    height: 1500,
                  }}
                />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-border/70 bg-card/95 px-6 py-5 shadow-[0_20px_50px_-30px_rgba(43,40,38,0.4)] backdrop-blur-sm md:block">
              <p className="font-serif text-lg text-foreground">
                Настоящее ателье
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Практика в мастерской ByNadia
              </p>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-14 border-t border-border/60 bg-background/60 md:mt-20">
        <div className="container-x flex flex-wrap gap-x-6 gap-y-2 py-4 text-[11px] uppercase tracking-[0.22em] text-muted-foreground/80">
          <span>Шитьё с нуля</span>
          <span aria-hidden>·</span>
          <span>Повышение мастерства</span>
          <span aria-hidden>·</span>
          <span>Индивидуальное обучение</span>
        </div>
      </div>
    </section>
  );
}
