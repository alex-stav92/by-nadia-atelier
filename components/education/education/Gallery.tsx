import { AtelierImage, pexels } from './AtelierImage';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const gallery = [
  {
    src: pexels('7147652', 900, 1125),
    alt: 'Работа за швейной машиной в мастерской',
    caption: 'Рабочий процесс',
    span: 'col-span-7 aspect-[4/5]',
    sizes: '(min-width: 768px) 55vw, 100vw',
  },
  {
    src: pexels('4621930', 800, 800),
    alt: 'Швейные машины у кирпичной стены',
    caption: 'Швейные машины',
    span: 'col-span-5 aspect-square',
    sizes: '(min-width: 768px) 40vw, 100vw',
  },
  {
    src: pexels('30056475', 800, 1000),
    alt: 'Рулон тканей в натуральных оттенках',
    caption: 'Ткани и фактуры',
    span: 'col-span-4 aspect-[4/5]',
    sizes: '(min-width: 768px) 30vw, 100vw',
  },
  {
    src: pexels('7775480', 1000, 700),
    alt: 'Раскрой и разметка ткани',
    caption: 'Раскрой',
    span: 'col-span-8 aspect-[16/10]',
    sizes: '(min-width: 768px) 60vw, 100vw',
  },
  {
    src: pexels('30902519', 800, 1000),
    alt: 'Швейная машина строчит коричневую ткань',
    caption: 'Детали и строчка',
    span: 'col-span-5 aspect-[4/5]',
    sizes: '(min-width: 768px) 40vw, 100vw',
  },
  {
    src: pexels('4614229', 800, 800),
    alt: 'Рулон ткани в мастерской ателье',
    caption: 'Атмосфера мастерской',
    span: 'col-span-7 aspect-square',
    sizes: '(min-width: 768px) 50vw, 100vw',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Галерея"
          title="Атмосфера мастерской ByNadia"
          lead="Процессы, оборудование и материалы — то, что окружает вас на занятиях."
        />
        <div className="mt-12 grid grid-cols-12 gap-4 md:gap-6">
          {gallery.map((g, i) => (
            <Reveal
              key={g.caption}
              delay={(i % 2) * 120}
              className={g.span}
            >
              <figure className="group relative h-full overflow-hidden rounded-2xl border border-border/70">
                <div className="relative h-full w-full">
                  <AtelierImage
                    sizes={g.sizes}
                    photo={{ src: g.src, alt: g.alt, width: 900, height: 1000 }}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-background/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                  {g.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
