import portrait from '../assets/me2.jpg';
import { award, education, jobs, ui } from '../data/content';
import { usePreferences } from '../preferences/context';

const Experience = () => {
  const { t } = usePreferences();

  return (
    <section id="experience" data-tone="light" className="pt-32 [--foot:8rem] sm:pt-48 sm:[--foot:12rem]">
      <div className="shell grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-wrap items-end justify-between gap-6 lg:sticky lg:top-28 lg:block lg:self-start">
          <h2 className="section-title">{t(ui.experience.title)}</h2>
          <img
            src={portrait}
            alt={t(ui.experience.portrait)}
            loading="lazy"
            decoding="async"
            className="size-24 shrink-0 rounded-3xl object-cover sm:size-36 lg:mt-12 lg:aspect-[4/5] lg:h-auto lg:max-h-[calc(100svh-16rem)] lg:w-full lg:rounded-[1.75rem]"
          />
        </div>

        <div>
          {jobs.map((job) => (
            <article key={job.company} className="border-t border-line py-12 first:border-t-0 first:pt-0 lg:first:pt-2">
              <div className="flex flex-col justify-between gap-x-8 gap-y-1 sm:flex-row sm:items-baseline">
                <h3 className="text-xl tracking-[-0.025em] sm:text-2xl">{job.company}</h3>
                <p className="shrink-0 text-muted">{t(job.period)}</p>
              </div>
              <p className="mt-2 text-muted">
                {t(job.role)}, {job.place}
              </p>
              <ul className="mt-7 max-w-[40rem] text-[0.9375rem]">
                {t(job.points).map((point) => (
                  <li key={point} className="border-t border-line py-3">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <dl className="grid gap-x-12 gap-y-8 border-t border-line pt-12 sm:grid-cols-2">
            {[
              { term: ui.experience.education, item: education },
              { term: ui.experience.award, item: award },
            ].map(({ term, item }) => (
              <div key={term.en}>
                <dt className="text-muted">{t(term)}</dt>
                <dd className="mt-2">
                  <p className="text-lg leading-snug tracking-[-0.02em]">{t(item.title)}</p>
                  <p className="mt-1 text-muted">{t(item.detail)}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Experience;
