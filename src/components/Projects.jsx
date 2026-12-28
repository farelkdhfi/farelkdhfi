import { featuredProjects, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import ProjectWheel from './ProjectWheel';

const external = { target: '_blank', rel: 'noreferrer' };

const Facts = ({ facts, className = 'grid-cols-2' }) => {
  const { t } = usePreferences();
  return (
    <dl className={`grid gap-x-6 gap-y-5 ${className}`}>
      {facts.map((fact) => (
        <div key={fact.label.en} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 max-w-44 leading-snug text-muted">{t(fact.label)}</dt>
          <dd className="text-lg leading-none tabular-nums tracking-[-0.03em]">{t(fact.value)}</dd>
        </div>
      ))}
    </dl>
  );
};

const Shot = ({ project }) => {
  const image = (
    <img
      src={project.image}
      alt=""
      loading="lazy"
      decoding="async"
      className="size-full object-cover object-top"
    />
  );
  // Internal systems have a picture but nowhere to link to.
  if (!project.url) return <div className="frame aspect-video bg-surface">{image}</div>;
  return (
    <a href={project.url} {...external} tabIndex={-1} aria-hidden="true" className="frame block aspect-video bg-surface">
      {image}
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
      <h3 className="project-title">{project.title}</h3>
      <p className="mt-1 text-muted">
        {t(project.role)}, {project.year}
      </p>
    </div>
  );
};

/** Text on the page's left column; picture and points on the right one. */
const LeadProject = ({ project }) => {
  const { t } = usePreferences();
  return (
    <article className="project-text axis lg:grid-rows-[auto_1fr]">
      <div className="lg:col-start-2 lg:row-start-1">
        <Shot project={project} />
      </div>
      <div className="mt-6 flex flex-col gap-6 sm:max-w-xl lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <Heading project={project} />
        <p>{t(project.summary)}</p>
        <Facts facts={project.facts} />
        <p className="text-muted">{project.tech.join(', ')}</p>
        <Links project={project} />
      </div>
      <ul className="mt-8 grid gap-x-8 text-muted sm:grid-cols-3 lg:col-start-2 lg:mt-6">
        {t(project.points).map((point) => (
          <li key={point} className="border-t border-line py-3">
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
};

const PairedProject = ({ project }) => {
  const { t } = usePreferences();
  return (
    <article className="project-text min-w-0">
      <Shot project={project} />
      <div className="mt-6 flex flex-col gap-6">
        <Heading project={project} />
        <p className="max-w-lg">{t(project.summary)}</p>
        <ul className="grid gap-x-8 text-muted sm:grid-cols-2">
          {t(project.points).map((point) => (
            <li key={point} className="border-t border-line py-3">
              {point}
            </li>
          ))}
        </ul>
        {project.facts.length > 0 && <Facts facts={project.facts} className="grid-cols-2 sm:grid-cols-4" />}
        <p className="text-muted">{project.tech.join(', ')}</p>
        <Links project={project} />
      </div>
    </article>
  );
};

const Projects = () => {
  const { t } = usePreferences();
  const [lead, second, ...rest] = featuredProjects;

  return (
    <section id="work" data-tone="light" className="pt-28 [--foot:6rem] sm:pt-36 sm:[--foot:9rem]">
      <div className="shell">
        <div className="axis items-end">
          <h2 className="section-title">{t(ui.work.title)}</h2>
          <p className="mt-4 max-w-sm text-sm text-muted lg:mt-0 lg:pb-1">{t(ui.work.intro)}</p>
        </div>

        <div className="mt-12 space-y-20 sm:mt-20 sm:space-y-32">
          <LeadProject project={lead} />
          <LeadProject project={second} />
          <div className="grid grid-cols-1 gap-x-10 gap-y-20 sm:gap-y-32 lg:grid-cols-2">
            {rest.map((project) => (
              <PairedProject key={project.title} project={project} />
            ))}
          </div>
        </div>

        <ProjectWheel />
      </div>
    </section>
  );
};

export default Projects;
