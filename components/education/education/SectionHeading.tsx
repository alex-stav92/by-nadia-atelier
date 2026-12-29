import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  light = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p
        className={`text-[11px] uppercase tracking-[0.28em] ${
          light ? 'text-background/40' : 'text-accent'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif text-3xl leading-tight md:text-5xl ${
          light ? 'text-background' : 'text-foreground'
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${
            light ? 'text-background/60' : 'text-muted-foreground'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
