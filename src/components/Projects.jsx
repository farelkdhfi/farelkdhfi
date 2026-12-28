import { useState } from 'react';
import { featuredProjects, moreProjects, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import LiquidStage from './LiquidStage';

const external = { target: '_blank', rel: 'noreferrer' };

const Facts = ({ facts, large = false }) => {
  const { t } = usePreferences();
  return (
    <dl className={`grid grid-cols-2 gap-x-8 ${large ? 'w-full gap-y-10' : 'gap-y-7'}`}>
      {facts.map((fact) => (
        <div key={fact.label.en} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 max-w-44 text-[0.9375rem] leading-snug text-muted">{t(fact.label)}</dt>
          <dd className={`tabular-nums tracking-[-0.045em] ${large ? 'text-5xl leading-none lg:text-7xl' : 'text-4xl leading-none'}`}>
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
      <div className="flex items-center bg-surface px-6 py-12 sm:aspect-video sm:p-12">
        <Facts facts={project.facts} large />
      </div>
    );
  }
  return (
    <a href={project.url} {...external} tabIndex={-1} aria-hidden="true" className="block aspect-video overflow-hidden bg-surface">
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="size-full border border-line object-cover object-top"
      />
    </a>
  );
};

const Links = ({ project }) => {
  const { t } = usePreferences();
  if (!project.url) return <p className="text-muted">{t(ui.work.internal)}</p>;
  return (
    <div className="flex flex-wrap gap-x-7 gap-y-3">
      <a href={project.url} {...external} className="text-link">
        {t(ui.work.visit)}
        <span className="sr-only"> {project.title}</span>
      </a>
      {project.links.map((link) => (
        <a key={link.url} href={link.url} {...external} className="text-link">
          {t(link.label)}
        </a>
      ))}
    </div>
  );
};

const Heading = ({ project }) => {
  const { t } = usePreferences();
  return (
    <div>
      <h3 className="text-4xl leading-none tracking-[-0.045em] sm:text-5xl">{project.title}</h3>
      <p className="mt-3 text-muted">
        {t(project.role)}, {project.year}
      </p>
    </div>
  );
};

const Points = ({ project }) => {
  const { t } = usePreferences();
  return (
    <ul className="mt-6 text-muted">
      {t(project.points).map((point) => (
        <li key={point} className="border-t border-line py-3">
          {point}
        </li>
      ))}
    </ul>
  );
};

const LeadProject = ({ project }) => {
  const { t } = usePreferences();
  return (
    <article>
      <Shot project={project} />
      <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-9 lg:mt-10 lg:grid-cols-[1fr_1.35fr_1fr]">
        <Heading project={project} />
        <div>
          <p className="text-xl leading-snug tracking-[-0.01em] sm:text-2xl">{t(project.summary)}</p>
          <Points project={project} />
        </div>
        <div className="flex flex-col gap-8">
          <Facts facts={project.facts} />
          <p className="text-[0.9375rem] text-muted">{project.tech.join(', ')}</p>
          <Links project={project} />
        </div>
      </div>
    </article>
  );
};

const PairedProject = ({ project }) => {
  const { t } = usePreferences();
  return (
    <article className="min-w-0">
      <Shot project={project} />
      <div className="mt-8">
        <Heading project={project} />
        <p className="mt-6 text-xl leading-snug tracking-[-0.01em]">{t(project.summary)}</p>
        <Points project={project} />
        <p className="mb-7 mt-4 text-[0.9375rem] text-muted">{project.tech.join(', ')}</p>
        <Links project={project} />
      </div>
    </article>
  );
};

const MoreProjects = () => {
  const { t } = usePreferences();
  const [current, setCurrent] = useState(0);

  return (
    <div className="mt-32 sm:mt-48">
      <h3 className="text-4xl leading-none tracking-[-0.045em] sm:text-5xl">{t(ui.work.moreTitle)}</h3>

      <div className="mt-12 grid grid-cols-1 gap-x-20 lg:grid-cols-[1fr_minmax(0,34rem)]">
        <ul className="border-b border-line">
          {moreProjects.map((project, index) => (
            <li key={project.title} className="border-t border-line">
              <a
                href={project.url}
                {...external}
                onMouseEnter={() => setCurrent(index)}
                onFocus={() => setCurrent(index)}
                className={`flex items-start gap-5 py-6 transition-opacity duration-300 ${
                  index === current ? '' : 'lg:opacity-55'
                }`}
              >
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-24 shrink-0 border border-line object-cover object-top sm:w-32 lg:hidden"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="text-2xl tracking-[-0.03em]">{project.title}</span>
                    <span className="tabular-nums">{project.year}</span>
                  </span>
                  <span className="mt-1 block max-w-[36rem] text-base leading-normal">{t(project.desc)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block" aria-hidden="true">
          <div className="sticky top-28 aspect-video overflow-hidden border border-line bg-surface">
            {moreProjects.map((project, index) => (
              <img
                key={project.title}
                src={project.image}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${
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
    <section id="work" data-tone="light" className="pb-28 pt-28 sm:pb-40 sm:pt-32">
      <div className="shell">
        <div className="grid grid-cols-1 items-end gap-x-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:pb-6">
            <h2 className="section-title">{t(ui.work.title)}</h2>
            <p className="mt-6 max-w-md text-lg text-muted">{t(ui.work.intro)}</p>
          </div>
          <LiquidStage mode="work" className="mt-6 h-72 sm:h-96 lg:-mr-10 lg:mt-0 lg:h-[28rem]" />
        </div>

        <div className="mt-8 space-y-28 sm:mt-14 sm:space-y-40">
          <LeadProject project={lead} />
          <LeadProject project={second} />
          <div className="grid grid-cols-1 gap-x-10 gap-y-28 lg:grid-cols-2">
            {rest.map((project) => (
              <PairedProject key={project.title} project={project} />
            ))}
          </div>
        </div>

        <MoreProjects />
      </div>
    </section>
  );
};

export default Projects;
