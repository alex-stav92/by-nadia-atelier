import Link from 'next/link';

const directions = [
  {
    href: '/atelier',
    label: 'Atelier',
    sub: 'Частным клиентам',
    active: false,
  },
  {
    href: '/production',
    label: 'Production',
    sub: 'Брендам и компаниям',
    active: false,
  },
  {
    href: '/education',
    label: 'Education',
    sub: 'Обучение шитью',
    active: true,
  },
];

const navLinks = [
  { href: '#directions', label: 'Направления' },
  { href: '#skills', label: 'Навыки' },
  { href: '#process', label: 'Как проходит' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-x py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-4 md:gap-10">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-serif text-2xl tracking-[0.18em] transition-opacity duration-300 hover:opacity-70"
            >
              BY NADIA
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/60">
              Ателье и швейное производство для людей, брендов и компаний.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.28em] text-background/35">
              Ставрополь, Россия
            </p>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-background/35">
              Навигация
            </h3>
            <nav className="mt-5" aria-label="Навигация в подвале">
              <ul className="space-y-3">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-background/35">
              Направления
            </h3>
            <nav className="mt-5" aria-label="Направления BY NADIA">
              <ul className="space-y-4">
                {directions.map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} className="group block">
                      <span
                        className={`text-sm transition-colors duration-300 ${
                          d.active
                            ? 'text-background'
                            : 'text-background/70 group-hover:text-background'
                        }`}
                      >
                        {d.label}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-background/35">
                        {d.sub}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-background/35">
              Контакты
            </h3>
            <div className="mt-5 space-y-4">
              <a
                href="https://yandex.com/maps/36/stavropol/house/ulitsa_50_let_vlksm_33/YEgYfwVgSEIHQFpvfXxwcH5hbQ%3D%3D/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <span className="block text-sm text-background/70 transition-colors duration-300 group-hover:text-background">
                  ул. 50 лет ВЛКСМ, 33
                </span>
                <span className="mt-1 block text-[11px] text-background/35">
                  Открыть в Яндекс Картах →
                </span>
              </a>
              <div>
                <span className="block text-sm text-background/70">
                  Пн–Пт, 8:00–19:00
                </span>
                <span className="mt-1 block text-[11px] text-background/35">
                  График работы
                </span>
              </div>
              <a
                href="tel:+79614584820"
                className="block text-sm text-background/70 transition-colors duration-300 hover:text-background"
              >
                +7 961 458-48-20
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
                <a
                  href="https://t.me/ByNadia26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                >
                  Telegram
                </a>
                <a
                  href="https://max.ru/u/f9LHodD0cOKqztAgt3rTXh1nkeDbZf1YI0SaRBV9cNuDRUJX_i4dbZ0PBls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                >
                  MAX
                </a>
                <a
                  href="https://m.vk.com/bynadia26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                >
                  ВКонтакте
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-background/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] uppercase tracking-[0.22em] text-background/30">
            © BY NADIA, 2026
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-background/30">
            Ателье · Швейное производство · Education
          </p>
        </div>
      </div>
    </footer>
  );
}
