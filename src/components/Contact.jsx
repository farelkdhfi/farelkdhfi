import { useEffect, useState } from 'react';
import { email, socials, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import StackStage from './StackStage';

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
    <footer id="contact" className="border-t border-line">
      <div className="shell grid items-center gap-x-12 pt-20 lg:grid-cols-[1.2fr_1fr] lg:pt-28">
        <div>
          <h2 className="max-w-[12ch] text-[clamp(2.6rem,6vw,5rem)] font-medium leading-none tracking-[-0.042em]">
            {t(ui.contact.title)}
          </h2>
          <p className="mt-7 max-w-md text-lg text-muted">{t(ui.contact.text)}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={`mailto:${email}`} className="text-link break-all text-xl font-medium sm:text-2xl">
              {email}
            </a>
            <button type="button" onClick={copy} className="py-2 text-muted transition-colors hover:text-ink">
              <span aria-live="polite">{t(copied ? ui.contact.copied : ui.contact.copy)}</span>
            </button>
          </div>
        </div>

        <StackStage mode="contact" className="mt-6 h-80 sm:h-[26rem] lg:mt-0 lg:h-[34rem]" />
      </div>

      <div className="shell">
        <div className="mt-10 flex flex-col gap-4 border-t border-line py-7 text-muted sm:flex-row sm:items-center sm:justify-between">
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
