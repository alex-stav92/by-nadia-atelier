import { AtelierImage, pexels } from './AtelierImage';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const directions = [
  {
    num: '01',
    title: 'Шитьё с нуля',
    text: 'Знакомство со швейной машиной, основные операции, обработка швов и создание первых изделий.',
    photo: {
      src: pexels('4622206', 800, 1000),
      alt: 'Первые стежки на швейной машине под руководством мастера',
      width: 800,
      height: 1000,
    },
  },
  {
    num: '02',
    title: 'Повышение мастерства',
    text: 'Совершенствование техники, сложные узлы, обработка изделий и профессиональные секреты.',
    photo: {
      src: pexels('5830691', 800, 1000),
      alt: 'Отработка сложных швейных операций в ателье',
      width: 800,
      height: 1000,
    },
  },
  {
    num: '03',
    title: 'Индивидуальное обучение',
    text: 'Персональная программа занятий с учётом ваших целей, опыта и интересов.',
    photo: {
      src: pexels('6461103', 800, 1000),
      alt: 'Персональное занятие: выкройки, инструменты и раскрой на рабочем столе',
      width: 800,
      height: 1000,
    },
  },
];

export default function Directions() {
  return (
    <section id="directions" className="bg-secondary/50 py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Направления обучения"
          title="Три пути в профессию"
          lead="Выберите формат, который подходит именно вам: первый шаг, рост мастерства или персональная программа."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {directions.map((d, i) => (
            <Reveal key={d.num} delay={i * 140}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-shadow duration-500 hover:shadow-[0_30px_60px_-40px_rgba(43,40,38,0.35)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <AtelierImage
                      sizes="(min-width: 768px) 30vw, 100vw"
                      photo={d.photo}
                    />
                  </div>
                  <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 font-serif text-xs tracking-[0.15em] text-foreground backdrop-blur-sm">
                    {d.num}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="font-serif text-2xl text-foreground">
                    {d.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {d.text}
                  </p>
                  <a
                    href="#contacts"
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-accent transition-colors duration-300 hover:text-foreground"
                  >
                    Записаться
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
