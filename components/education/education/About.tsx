import { AtelierImage, pexels } from './AtelierImage';
import Reveal from './Reveal';

const facts = [
  {
    title: 'Действующее производство',
    text: 'Учимся там, где ежедневно создают изделия для клиентов.',
  },
  {
    title: 'Практика, а не теория',
    text: 'Каждый приём осваивается руками, на настоящих материалах.',
  },
  {
    title: 'Живая атмосфера мастерской',
    text: 'Работа в пространстве настоящего швейного ателье.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="grid grid-cols-5 grid-rows-6 gap-4 sm:gap-5">
              <div className="col-span-3 row-span-6 overflow-hidden rounded-2xl border border-border/70">
                <div className="relative h-full min-h-[320px] w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 30vw, 60vw"
                    photo={{
                      src: pexels('7147649', 900, 1200),
                      alt: 'Мастер за швейной машиной в светлой мастерской ByNadia',
                      width: 900,
                      height: 1200,
                    }}
                  />
                </div>
              </div>
              <div className="col-span-2 row-span-3 overflow-hidden rounded-2xl border border-border/70">
                <div className="relative h-full min-h-[160px] w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 20vw, 40vw"
                    photo={{
                      src: pexels('4614225', 700, 700),
                      alt: 'Рабочее место с нитками, тканями и инструментами',
                      width: 700,
                      height: 700,
                    }}
                  />
                </div>
              </div>
              <div className="col-span-2 row-span-3 overflow-hidden rounded-2xl border border-border/70">
                <div className="relative h-full min-h-[160px] w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 20vw, 40vw"
                    photo={{
                      src: pexels('4614206', 700, 700),
                      alt: 'Рабочий стол с раскроем и швейными инструментами',
                      width: 700,
                      height: 700,
                    }}
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
                О школе
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">
                Больше, чем просто обучение шитью
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                ByNadia — это действующее швейное ателье с опытом работы и
                настоящим производством. Мы делимся знаниями, которые ежедневно
                применяем на практике. Здесь вы учитесь не по сухим инструкциям,
                а непосредственно в атмосфере профессиональной мастерской.
              </p>
            </Reveal>
            <div className="mt-10 space-y-6 border-t border-border/70 pt-8">
              {facts.map((f, i) => (
                <Reveal key={f.title} delay={i * 120}>
                  <div className="flex gap-5">
                    <span className="font-serif text-sm text-accent">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg text-foreground">
                        {f.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {f.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
