import { AtelierImage, pexels } from './AtelierImage';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const advantages = [
  {
    title: 'Реальное профессиональное оборудование',
    text: 'Промышленные швейные машины и инструменты, на которых ежедневно работает ателье.',
  },
  {
    title: 'Практика на настоящих материалах',
    text: 'Качественные ткани и фурнитура — те же, что используются при пошиве для клиентов.',
  },
  {
    title: 'Работа с реальными задачами',
    text: 'Упражнения построены на ситуациях из практики мастерской, а не на абстрактных примерах.',
  },
  {
    title: 'Внимание к деталям и качеству',
    text: 'Учим видеть посадку, аккуратность швов и отделку так, как это принято в профессиональной среде.',
  },
  {
    title: 'Весь процесс создания изделия',
    text: 'От идеи и материалов до готовой вещи — вы видите полный путь изделия в ателье.',
  },
];

export default function AtelierAdvantages() {
  return (
    <section className="bg-foreground py-20 text-background md:py-28">
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="Обучение в настоящем ателье"
          title="Теория, которая сразу становится практикой"
          lead="Занятия проходят в действующей мастерской ByNadia — там же, где рождаются изделия для клиентов."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8 border-t border-background/15 pt-8">
            {advantages.map((a, i) => (
              <Reveal key={a.title} delay={i * 100}>
                <div className="flex gap-6">
                  <span className="font-serif text-sm text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl leading-snug">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-background/60">
                      {a.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-5">
            <Reveal delay={100} className="col-span-2">
              <div className="relative overflow-hidden rounded-2xl border border-background/10">
                <div className="relative aspect-[16/9] w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    photo={{
                      src: pexels('4621930', 1200, 675),
                      alt: 'Профессиональные швейные машины в мастерской',
                      width: 1200,
                      height: 675,
                    }}
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="relative overflow-hidden rounded-2xl border border-background/10">
                <div className="relative aspect-square w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    photo={{
                      src: pexels('9983579', 700, 700),
                      alt: 'Работа за швейной машиной в тёплом свете мастерской',
                      width: 700,
                      height: 700,
                    }}
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={260}>
              <div className="relative overflow-hidden rounded-2xl border border-background/10">
                <div className="relative aspect-square w-full">
                  <AtelierImage
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    photo={{
                      src: pexels('4614223', 700, 700),
                      alt: 'Заправка нити в швейную машину — внимание к деталям',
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
