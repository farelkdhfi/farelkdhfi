import { featuredProjects, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import LiquidStage from './LiquidStage';
import ProjectWheel from './ProjectWheel';

const external = { target: '_blank', rel: 'noreferrer' };

const Facts = ({ facts }) => {
  const { t } = usePreferences();
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-7">
      {facts.map((fact) => (
        <div key={fact.label.en} className="flex flex-col-reverse justify-end">
          <dt className="mt-1.5 max-w-44 text-[0.9375rem] leading-snug text-muted">{t(fact.label)}</dt>
          <dd className="text-2xl leading-none tabular-nums tracking-[-0.035em]">{t(fact.value)}</dd>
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
      <h3 className="text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">{project.title}</h3>
      <p className="mt-2 text-muted">
        {t(project.role)}, {project.year}
      </p>
    </div>
  );
};

const Points = ({ project }) => {
  const { t } = usePreferences();
  return (
    <ul className="mt-7 text-[0.9375rem] text-muted">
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
      <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-9 lg:mt-12 lg:grid-cols-[1fr_1.35fr_1fr]">
        <Heading project={project} />
        <div>
          <p className="text-lg leading-normal sm:text-xl">{t(project.summary)}</p>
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
        <p className="mt-6 text-lg leading-normal">{t(project.summary)}</p>
        {project.facts.length > 0 && (
          <div className="mt-8">
            <Facts facts={project.facts} />
          </div>
        )}
        <Points project={project} />
        <p className="mb-7 mt-4 text-[0.9375rem] text-muted">{project.tech.join(', ')}</p>
        <Links project={project} />
      </div>
    </article>
  );
};

const Projects = () => {
  const { t } = usePreferences();
  const [lead, second, ...rest] = featuredProjects;

  return (
    <section id="work" data-tone="light" className="pt-32 [--foot:8rem] sm:pt-40 sm:[--foot:12rem]">
      <div className="shell">
        <div className="grid grid-cols-1 items-end gap-x-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:pb-6">
            <h2 className="section-title">{t(ui.work.title)}</h2>
            <p className="mt-5 max-w-sm text-muted">{t(ui.work.intro)}</p>
          </div>
          <LiquidStage mode="work" className="mt-6 h-72 sm:h-96 lg:-mr-10 lg:mt-0 lg:h-[28rem]" />
        </div>

        <div className="mt-10 space-y-32 sm:mt-20 sm:space-y-52">
          <LeadProject project={lead} />
          <LeadProject project={second} />
          <div className="grid grid-cols-1 gap-x-10 gap-y-32 lg:grid-cols-2">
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
