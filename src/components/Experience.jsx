import portrait from '../assets/me2.jpg';
import { award, education, jobs, ui } from '../data/content';
import { usePreferences } from '../preferences/context';

const Experience = () => {
  const { t } = usePreferences();

  return (
    <section id="experience" className="border-t border-line py-24 sm:py-32">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-wrap items-end justify-between gap-6 lg:block">
          <h2 className="section-title">{t(ui.experience.title)}</h2>
          <img
            src={portrait}
            alt={t(ui.experience.portrait)}
            loading="lazy"
            decoding="async"
            className="size-28 shrink-0 rounded-2xl object-cover sm:size-40 lg:mt-10 lg:size-56"
          />
        </div>

        <div>
          {jobs.map((job) => (
            <article key={job.company} className="border-t border-line py-9 first:border-t-0 first:pt-0 lg:first:pt-2">
              <div className="flex flex-col justify-between gap-x-8 gap-y-1 sm:flex-row sm:items-baseline">
                <h3 className="text-2xl font-medium tracking-tight">{job.company}</h3>
                <p className="shrink-0 text-muted">{t(job.period)}</p>
              </div>
              <p className="mt-1 text-muted">
                {t(job.role)}, {job.place}
              </p>
              <ul className="mt-5 max-w-[42rem] list-disc space-y-2.5 pl-5 marker:text-accent">
                {t(job.points).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}

          <dl className="grid gap-x-12 gap-y-8 border-t border-line pt-9 sm:grid-cols-2">
            {[
              { term: ui.experience.education, item: education },
              { term: ui.experience.award, item: award },
            ].map(({ term, item }) => (
              <div key={term.en}>
                <dt className="text-muted">{t(term)}</dt>
                <dd className="mt-2">
                  <p className="text-xl font-medium tracking-tight">{t(item.title)}</p>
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
