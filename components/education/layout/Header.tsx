'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const directions = [
  { href: '/atelier', label: 'ATELIER', sub: 'Частным клиентам' },
  { href: '/production', label: 'PRODUCTION', sub: 'Брендам' },
  { href: '/education', label: 'EDUCATION', sub: 'Обучение шитью' },
];

const sectionLinks = [
  { href: '#directions', label: 'Направления' },
  { href: '#skills', label: 'Навыки' },
  { href: '#process', label: 'Как проходит' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? 'border-border/50 bg-background/90 backdrop-blur-md'
          : 'border-border/30 bg-[#FBF0EF]/95'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          aria-label="By Nadia — главная"
          className="font-serif text-xl tracking-[0.18em] md:text-2xl"
        >
          BY NADIA
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <nav className="flex items-center gap-6" aria-label="Направление">
            {directions.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className={`group flex flex-col items-end leading-none ${
                  d.href === '/education' ? '' : ''
                }`}
              >
                <span
                  className={`text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 ${
                    d.href === '/education'
                      ? 'text-accent'
                      : 'text-foreground group-hover:text-accent'
                  }`}
                >
                  {d.label}
                </span>
                <span className="mt-1 text-[10px] tracking-wide text-foreground/50">
                  {d.sub}
                </span>
              </Link>
            ))}
          </nav>
          <nav
            className="flex items-center gap-7 border-l border-border/60 pl-8"
            aria-label="Навигация страницы"
          >
            {sectionLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-sm text-muted-foreground transition-colors hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <a
          href="#contacts"
          className="hidden h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium tracking-wide text-accent-foreground transition-all duration-300 hover:bg-accent/90 hover:shadow-[0_10px_30px_-12px_rgba(150,90,60,0.6)] lg:inline-flex"
        >
          Записаться
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/50 bg-background/95 backdrop-blur-md lg:hidden">
          <div className="container-x space-y-6 py-6">
            <nav aria-label="Направления" className="space-y-4">
              {directions.map((d) => (
                <Link
                  key={d.href}
                  href={d.href}
                  onClick={() => setOpen(false)}
                  className="block"
                >
                  <span
                    className={`text-sm font-medium uppercase tracking-[0.12em] ${
                      d.href === '/education' ? 'text-accent' : 'text-foreground'
                    }`}
                  >
                    {d.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-foreground/50">
                    {d.sub}
                  </span>
                </Link>
              ))}
            </nav>
            <nav
              aria-label="Навигация страницы"
              className="space-y-3 border-t border-border/60 pt-5"
            >
              {sectionLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-muted-foreground"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href="#contacts"
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-full bg-accent text-sm font-medium text-accent-foreground"
            >
              Записаться
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
