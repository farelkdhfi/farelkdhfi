import portrait from '../assets/me2.jpg';
import { award, education, jobs, ui } from '../data/content';
import { usePreferences } from '../preferences/context';

const Experience = () => {
  const { t } = usePreferences();

  return (
    <section id="experience" data-tone="light" className="pt-28 [--foot:6rem] sm:pt-36 sm:[--foot:9rem]">
      <div className="shell axis gap-y-14">
        <div className="lg:self-start lg:[@media(min-height:44rem)]:sticky lg:[@media(min-height:44rem)]:top-28">
          <h2 className="section-title">{t(ui.experience.title)}</h2>

          <div className="mt-8 flex items-end gap-5 lg:mt-12">
            <img
              src={portrait}
              alt={t(ui.experience.portrait)}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-28 shrink-0 rounded-2xl object-cover sm:w-36 lg:w-40"
            />
            <div className="pb-1 text-xs sm:text-sm">
              <p className="text-base leading-snug tracking-[-0.02em]">Setia Farel Kadhafi</p>
              <p className="mt-1 text-muted">Full stack developer</p>
              <p className="text-muted">Indonesia</p>
            </div>
          </div>

          <dl className="mt-10 max-w-sm border-b border-line text-xs sm:text-sm">
            {[
              { term: ui.experience.education, item: education },
              { term: ui.experience.award, item: award },
            ].map(({ term, item }) => (
              <div key={term.en} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-t border-line py-4">
                <dt className="text-muted">{t(term)}</dt>
                <dd>
                  <p>{t(item.title)}</p>
                  <p className="mt-0.5 text-muted">{t(item.detail)}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-14 text-xs sm:text-sm">
          {jobs.map((job) => (
            <article key={job.company}>
              <div className="flex flex-col justify-between gap-x-8 gap-y-1 sm:flex-row sm:items-baseline">
                <h3 className="project-title">{job.company}</h3>
                <p className="shrink-0 text-muted">{t(job.period)}</p>
              </div>
              <p className="mt-1 text-muted">
                {t(job.role)}, {job.place}
              </p>
              <ul className="mt-5 border-b border-line">
                {t(job.points).map((point) => (
                  <li key={point} className="border-t border-line py-3">
                    <span className="block max-w-[40rem]">{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
