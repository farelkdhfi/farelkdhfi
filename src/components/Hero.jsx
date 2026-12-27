import { email, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import StackStage from './StackStage';

const Hero = () => {
  const { t } = usePreferences();

  return (
    <section className="relative lg:min-h-svh">
      <div className="shell relative flex flex-col lg:min-h-svh lg:justify-center lg:pb-16 lg:pt-24">
        <StackStage
          mode="hero"
          className="-mx-5 -mb-7 mt-14 h-[46svh] min-h-80 lg:absolute lg:inset-y-0 lg:-right-10 lg:left-[48%] lg:mx-0 lg:my-0 lg:h-auto xl:-right-24"
        />

        <div className="relative pb-20 lg:pointer-events-none lg:max-w-[37rem] lg:pb-0 xl:max-w-[40rem]">
          <h1 className="text-[clamp(2.6rem,4.9vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.042em]">
            {t(ui.hero.title)}
          </h1>
          <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-muted">{t(ui.hero.intro)}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 lg:pointer-events-auto">
            <a
              href="#work"
              className="rounded-full bg-ink px-7 py-3.5 font-medium text-ground transition-colors hover:bg-accent"
            >
              {t(ui.hero.work)}
            </a>
            <a href={`mailto:${email}`} className="text-link py-2 font-medium">
              {t(ui.hero.contact)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
