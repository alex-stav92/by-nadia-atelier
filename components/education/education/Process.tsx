import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const steps = [
  {
    num: '01',
    title: 'Знакомство и определение целей',
    text: 'Обсуждаем ваш опыт, интересы и то, чего вы хотите достичь.',
  },
  {
    num: '02',
    title: 'Подбор программы обучения',
    text: 'Составляем план занятий под ваш уровень и задачи.',
  },
  {
    num: '03',
    title: 'Практические занятия',
    text: 'Осваиваем технику на настоящем оборудовании и материалах.',
  },
  {
    num: '04',
    title: 'Создание собственного изделия',
    text: 'Проходите полный путь: от мерок и кроя до готовой вещи.',
  },
  {
    num: '05',
    title: 'Результат и новые навыки',
    text: 'Забираете своё изделие и уверенность в собственных руках.',
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-secondary/50 py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Как проходит обучение"
          title="Понятный путь от интереса к результату"
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.num} className="bg-card">
              <Reveal delay={i * 100} className="flex h-full flex-col p-6 md:p-7">
                <span className="font-serif text-3xl text-accent/70">
                  {s.num}
                </span>
                <h3 className="mt-5 font-serif text-lg leading-snug text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
