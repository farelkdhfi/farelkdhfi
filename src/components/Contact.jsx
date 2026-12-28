import { useEffect, useState } from 'react';
import { email, socials, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import LiquidStage from './LiquidStage';

const Contact = () => {
  const { t } = usePreferences();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <footer id="contact" data-tone="dark" className="overflow-hidden">
      <div className="shell pt-32 sm:pt-44">
        <div className="grid grid-cols-1 items-center gap-x-10 lg:grid-cols-[1.35fr_1fr]">
          <h2 className="display">{t(ui.contact.title)}</h2>
          <LiquidStage mode="contact" className="order-first -mt-16 mb-4 h-80 sm:h-[26rem] lg:order-none lg:my-0 lg:h-[32rem]" />
        </div>

        <div className="mt-12 flex flex-col justify-between gap-10 lg:mt-16 lg:flex-row lg:items-end">
          <p className="max-w-sm text-sm text-muted">{t(ui.contact.text)}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href={`mailto:${email}`} className="text-link break-all text-lg tracking-[-0.025em] sm:text-xl">
              {email}
            </a>
            <button type="button" onClick={copy} className="py-2 text-sm text-muted transition-colors hover:text-ink">
              <span aria-live="polite">{t(copied ? ui.contact.copied : ui.contact.copy)}</span>
            </button>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-line py-8 text-sm text-muted sm:mt-28 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Setia Farel Kadhafi</p>
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="py-1 transition-colors hover:text-ink"
              >
                {social.name}
              </a>
            ))}
            <a href="#" className="py-1 transition-colors hover:text-ink">
              {t(ui.contact.top)}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
