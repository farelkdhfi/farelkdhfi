import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { ui } from '../data/content';
import { usePreferences } from '../preferences/context';

const links = [
  { label: ui.nav.work, href: '#work' },
  { label: ui.nav.skills, href: '#skills' },
  { label: ui.nav.experience, href: '#experience' },
  { label: ui.nav.contact, href: '#contact' },
];

const iconButton = 'grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/8';

const Navbar = () => {
  const { lang, setLang, theme, toggleTheme, t } = usePreferences();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-ground/85 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-ink focus:px-4 focus:py-2 focus:text-ground"
      >
        {t(ui.nav.skip)}
      </a>

      <nav className="shell flex h-16 items-center justify-between">
        <a href="#" className="text-xl font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Farel
        </a>

        <div className="flex items-center gap-1">
          <div className="mr-5 hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-base text-muted transition-colors hover:text-ink">
                {t(link.label)}
              </a>
            ))}
          </div>

          <div role="group" aria-label={t(ui.nav.language)} className="flex rounded-full border border-line p-0.5">
            {['en', 'id'].map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={code === 'en' ? 'English' : 'Bahasa Indonesia'}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`h-9 min-w-10 rounded-full px-2.5 text-sm font-medium transition-colors ${
                  lang === code ? 'bg-ink text-ground' : 'text-muted hover:text-ink'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t(theme === 'dark' ? ui.nav.toLight : ui.nav.toDark)}
            className={iconButton}
          >
            {theme === 'dark' ? <Sun size={19} strokeWidth={1.7} /> : <Moon size={19} strokeWidth={1.7} />}
          </button>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? ui.nav.closeMenu : ui.nav.openMenu)}
            className={`${iconButton} -mr-2.5 md:hidden`}
          >
            {open ? <X size={21} strokeWidth={1.7} /> : <Menu size={21} strokeWidth={1.7} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="shell pb-6 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-t border-line py-4 text-2xl font-medium tracking-tight"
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
