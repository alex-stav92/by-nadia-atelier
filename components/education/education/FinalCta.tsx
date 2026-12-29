import Reveal from './Reveal';

const CONTACTS = {
  whatsapp: 'https://wa.me/79614584820',
  telegram: 'https://t.me/ByNadia26',
};

export default function EducationHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container-x">
        <div className="grid min-h-[680px] items-center gap-8 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">

          {/* Левая часть */}
          <div className="relative z-10 py-6 lg:py-12">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-wine" />
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-wine">
                  ByNadia / Education
                </p>
              </div>

              <h1 className="mt-9 font-serif text-[48px] leading-[1.05] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[76px]">
                Искусство
                <br />
                создавать
                <br />
                <span className="italic text-wine">своими</span>
                <br />
                руками.
              </h1>

              <p className="mt-8 max-w-sm text-sm leading-7 text-muted-foreground md:text-base">
                Швейное мастерство, которое начинается с первого стежка.
                Учитесь создавать одежду в атмосфере настоящего ателье ByNadia.
              </p>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href="#courses"
                  className="inline-flex h-13 items-center justify-center bg-wine px-8 text-xs font-medium uppercase tracking-[0.12em] text-background transition-all duration-300 hover:bg-wine/90"
                >
                  Программы обучения
                  <span className="ml-4 text-base">↗</span>
                </a>

                <a
                  href={CONTACTS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-foreground/30 pb-1 text-xs tracking-wide text-foreground transition-colors hover:border-wine hover:text-wine"
                >
                  Задать вопрос
                </a>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-16 border-t border-border pt-5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Не просто учимся шить.
                  <span className="ml-2 text-wine">
                    Учимся создавать.
                  </span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* Правая часть — фотография */}
          <Reveal delay={200}>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-secondary md:aspect-[5/5.5]">
                <img
                  src="https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1400&q=85"
                  alt="Швейное мастерство и работа с тканью"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                <div className="absolute bottom-7 left-7 text-white">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/70">
                    Learn · Create · Inspire
                  </p>
                  <p className="mt-2 font-serif text-2xl italic">
                    Твоё время творить
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 hidden bg-background px-6 py-5 shadow-sm md:block">
                <p className="font-serif text-2xl text-wine">ByNadia</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  Школа швейного мастерства
                </p>
              </div>

              <div className="absolute -right-3 top-8 hidden h-20 w-20 items-center justify-center rounded-full border border-wine/30 bg-background/90 text-center md:flex">
                <span className="font-serif text-sm italic leading-tight text-wine">
                  Made
                  <br />
                  with
                  <br />
                  love
                </span>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}