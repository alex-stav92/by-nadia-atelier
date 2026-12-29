import { AtelierImage, pexels } from './AtelierImage';
import Reveal from './Reveal';

export default function Teacher() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl border border-border/70">
                <div className="relative aspect-[4/5] w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    photo={{
                      src: pexels('7147485', 900, 1125),
                      alt: 'Надя — основательница и преподаватель ByNadia',
                      width: 900,
                      height: 1125,
                    }}
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 right-5 rounded-2xl border border-border/70 bg-card px-6 py-4 shadow-[0_20px_50px_-30px_rgba(43,40,38,0.4)]">
                <p className="font-serif text-lg text-foreground">Надя</p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Основатель ByNadia
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
                Преподаватель
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">
                Ваш проводник в мир швейного мастерства
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                Надя — человек, который живёт швейным делом: она основала
                ByNadia, руководит ателье и ежедневно работает над изделиями —
                от небольших ремонтов до индивидуального пошива.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                На занятиях Надя делится тем, что использует сама: как
                устроена работа ателье, как принимаются решения по ткани,
                крою и обработке, и почему вещи выглядят дорого, когда всё
                сделано аккуратно.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <blockquote className="mt-8 border-l-2 border-accent pl-6 font-serif text-xl italic leading-relaxed text-foreground md:text-2xl">
                «Здесь вы учитесь в той же мастерской, где создаются вещи
                для наших клиентов»
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
