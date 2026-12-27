import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, moreProjects, ui } from '../data/content';
import { usePreferences } from '../preferences/context';

const external = { target: '_blank', rel: 'noreferrer' };

const Facts = ({ facts, large = false }) => {
  const { t } = usePreferences();
  return (
    <dl className={large ? 'grid w-full grid-cols-2 gap-x-8 gap-y-9' : 'flex flex-wrap gap-x-9 gap-y-5'}>
      {facts.map((fact) => (
        <div key={fact.label.en} className={`flex flex-col-reverse justify-end ${large ? '' : 'max-w-44'}`}>
          <dt className="text-[0.9375rem] leading-snug text-muted">{t(fact.label)}</dt>
          <dd className={`font-medium tabular-nums tracking-tight ${large ? 'text-5xl sm:text-6xl' : 'text-2xl'}`}>
            {t(fact.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
};

const Shot = ({ project }) => {
  if (!project.image) {
    return (
      <div className="flex items-center py-10 sm:aspect-video rounded-2xl border border-line bg-surface px-7 sm:p-12">
        <Facts facts={project.facts} large />
      </div>
    );
  }
  return (
    <a
      href={project.url}
      {...external}
      tabIndex={-1}
      aria-hidden="true"
      className="block aspect-video overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <img src={project.image} alt="" loading="lazy" decoding="async" className="size-full object-cover object-top" />
    </a>
  );
};

const Details = ({ project, showFacts }) => {
  const { t } = usePreferences();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-6">
        <h3 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{project.title}</h3>
        <span className="tabular-nums text-muted">{project.year}</span>
      </div>
      <p className="mt-1.5 text-muted">{t(project.role)}</p>
      <p className="mt-5 text-lg leading-relaxed">{t(project.summary)}</p>

      <ul className="mt-5 list-disc space-y-2 pl-5 text-muted marker:text-accent">
        {t(project.points).map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      {showFacts && project.facts.length > 0 && (
        <div className="mt-7">
          <Facts facts={project.facts} />
        </div>
      )}

      <p className="mt-7 border-t border-line pt-4 text-[0.9375rem] text-muted">{project.tech.join(', ')}</p>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-medium">
        {project.url && (
          <a href={project.url} {...external} className="text-link py-1">
            {t(ui.work.visit)}
            <span className="sr-only"> {project.title}</span>
          </a>
        )}
        {project.links.map((link) => (
          <a key={link.url} href={link.url} {...external} className="text-link py-1">
            {t(link.label)}
          </a>
        ))}
        {!project.url && <p className="font-normal text-muted">{t(ui.work.internal)}</p>}
      </div>
    </div>
  );
};

const MoreProjects = () => {
  const { t } = usePreferences();
  const [current, setCurrent] = useState(0);

  return (
    <div className="mt-28 sm:mt-40">
      <h3 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{t(ui.work.moreTitle)}</h3>

      <div className="mt-10 grid grid-cols-1 gap-x-16 lg:grid-cols-[1fr_26rem] xl:grid-cols-[1fr_30rem]">
        <ul className="border-b border-line">
          {moreProjects.map((project, index) => (
            <li key={project.title} className="border-t border-line">
              <a
                href={project.url}
                {...external}
                onMouseEnter={() => setCurrent(index)}
                onFocus={() => setCurrent(index)}
                className="group flex items-start gap-5 py-5"
              >
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-24 shrink-0 rounded-lg border border-line object-cover object-top sm:w-32 lg:hidden"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="text-xl font-medium tracking-tight transition-colors group-hover:text-accent">
                      {project.title}
                    </span>
                    <span className="flex shrink-0 items-center gap-2 tabular-nums text-muted">
                      {project.year}
                      <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  </span>
                  <span className="mt-1 block max-w-[34rem] text-base leading-normal text-muted">{t(project.desc)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block" aria-hidden="true">
          <div className="sticky top-28 aspect-video overflow-hidden rounded-2xl border border-line bg-surface">
            {moreProjects.map((project, index) => (
              <img
                key={project.title}
                src={project.image}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-300 ${
                  index === current ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const { t } = usePreferences();
  const [lead, second, ...rest] = featuredProjects;

  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="shell">
        <div className="max-w-2xl">
          <h2 className="section-title">{t(ui.work.title)}</h2>
          <p className="mt-5 text-lg text-muted">{t(ui.work.intro)}</p>
        </div>

        <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-28">
          {[lead, second].map((project) => (
            <article key={project.title} className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
              <Shot project={project} />
              <Details project={project} showFacts />
            </article>
          ))}

          <div className="grid grid-cols-1 gap-x-14 gap-y-20 lg:grid-cols-2">
            {rest.map((project) => (
              <article key={project.title} className="grid min-w-0 grid-cols-1 content-start gap-8">
                <Shot project={project} />
                <Details project={project} />
              </article>
            ))}
          </div>
        </div>

        <MoreProjects />
      </div>
    </section>
  );
};

export default Projects;
