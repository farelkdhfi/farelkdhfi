import { email, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import LiquidStage from './LiquidStage';

const Hero = () => {
  const { t } = usePreferences();

  return (
    <section data-tone="dark" className="flex min-h-[calc(100svh+var(--curve))] flex-col [--foot:0px]">
      <LiquidStage mode="hero" className="min-h-72 flex-1" />

      <div className="shell pb-10 pt-2 lg:pb-14">
        <h1 className="display max-w-[19em]">{t(ui.hero.title)}</h1>

        <div className="mt-7 flex flex-col justify-between gap-8 lg:mt-9 lg:flex-row lg:items-end">
          <p className="max-w-[30rem] leading-relaxed text-muted">{t(ui.hero.intro)}</p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#work"
              className="rounded-full bg-ink px-6 py-3 font-medium text-ground transition-colors hover:bg-[#cfcfcf]"
            >
              {t(ui.hero.work)}
            </a>
            <a href={`mailto:${email}`} className="text-link">
              {t(ui.hero.contact)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
