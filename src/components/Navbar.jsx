import { useEffect, useState } from 'react';
import { ui } from '../data/content';
import { usePreferences } from '../preferences/context';

const links = [
  { label: ui.nav.work, href: '#work' },
  { label: ui.nav.skills, href: '#skills' },
  { label: ui.nav.experience, href: '#experience' },
  { label: ui.nav.contact, href: '#contact' },
];

const BAR = 32; // Half the bar's height: the line that decides its tone.

const Navbar = () => {
  const { lang, setLang, t } = usePreferences();
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState('dark');

  // Take the tone of whichever section is passing under the bar.
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > [data-tone], footer[data-tone]')];
    const under = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => (isIntersecting ? under.add(target) : under.delete(target)));
        // Sections overlap at their curved edge; the later one is on top.
        const front = sections.filter((section) => under.has(section)).at(-1);
        if (front) setTone(front.dataset.tone);
      },
      { rootMargin: `-${BAR}px 0px -${window.innerHeight - BAR - 1}px 0px` },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header data-tone={open ? 'dark' : tone} className="fixed inset-x-0 top-0 z-50 transition-colors duration-300">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ground"
      >
        {t(ui.nav.skip)}
      </a>

      <nav className="shell flex h-16 items-center justify-between gap-6">
        <a href="#" className="font-medium tracking-tight" onClick={() => setOpen(false)}>
          Setia Farel Kadhafi
        </a>

        <div className="flex items-center gap-5 md:gap-10">
          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-[0.9375rem] text-muted transition-colors hover:text-ink">
                {t(link.label)}
              </a>
            ))}
          </div>

          <div role="group" aria-label={t(ui.nav.language)} className="flex">
            {['en', 'id'].map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={code === 'en' ? 'English' : 'Bahasa Indonesia'}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`h-11 px-2 text-[0.9375rem] transition-colors ${
                  lang === code ? 'text-ink underline decoration-1 underline-offset-[6px]' : 'text-muted hover:text-ink'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? ui.nav.closeMenu : ui.nav.openMenu)}
            className="relative -mr-2.5 size-11 md:hidden"
          >
            {[open ? 'rotate-45' : '-translate-y-[4px]', open ? '-rotate-45' : 'translate-y-[4px]'].map((move) => (
              <span
                key={move}
                className={`absolute left-2.5 right-2.5 top-1/2 h-[1.5px] bg-current transition-transform duration-300 ${move}`}
              />
            ))}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="shell flex h-[calc(100svh-4rem)] flex-col justify-end pb-10 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-t border-line py-4 text-3xl tracking-[-0.035em]"
            >
              {t(link.label)}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
