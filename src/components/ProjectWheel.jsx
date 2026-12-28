import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { moreProjects, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import { createWheel } from '../wheel/wheel';

const isSource = (url) => url.startsWith('https://github.com/');

/** Sizes the name so its longest line fills the card. */
const nameSize = (lines) => `${Math.min(21, 138 / Math.max(...lines.map((line) => line.length)))}cqw`;

const Detail = ({ project, onClose }) => {
  const { t } = usePreferences();
  return (
    <div key={project.title} className="wheel-text">
      <div className="flex items-start justify-between gap-6">
        <h4 className="text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">{project.title}</h4>
        <button type="button" onClick={onClose} className="-my-2 flex shrink-0 items-center gap-2 py-3 text-[0.9375rem]">
          <span className="text-link">{t(ui.work.close)}</span>
        </button>
      </div>
      <p className="mt-1 tabular-nums text-muted">{project.year}</p>
      <p className="mt-4 max-w-xl text-lg leading-normal">{t(project.desc)}</p>
      <ul className="mt-5 flex flex-wrap gap-2 text-[0.9375rem]">
        {project.tech.map((tech) => (
          <li key={tech} className="rounded-full border border-line px-4 py-1.5">
            {tech}
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <a href={project.url} target="_blank" rel="noreferrer" className="text-link">
          {t(isSource(project.url) ? ui.work.source : ui.work.visit)}
          <span className="sr-only"> {project.title}</span>
        </a>
      </p>
    </div>
  );
};

const ProjectWheel = () => {
  const { t } = usePreferences();
  const stage = useRef(null);
  const room = useRef(null);
  const slot = useRef(null);
  const cards = useRef([]);
  const wheel = useRef(null);

  const [chosen, setChosen] = useState(null);
  const [shown, setShown] = useState(null); // whose text is showing; follows once the card lands
  const [pointed, setPointed] = useState(null);
  const [tabStop, setTabStop] = useState(0);

  useLayoutEffect(() => {
    wheel.current = createWheel({
      stage: stage.current,
      room: room.current,
      slot: slot.current,
      cards: cards.current,
      onArrive: setShown,
    });
    return () => wheel.current.destroy();
  }, []);

  const choose = (index) => {
    setChosen(index);
    setShown(null);
    setPointed(null);
    wheel.current.choose(index);
  };

  const close = () => {
    cards.current[chosen]?.focus({ preventScroll: true });
    choose(null);
  };

  // On small screens the detail opens below the wheel, often out of view.
  useEffect(() => {
    if (shown === null) return;
    const below = slot.current.parentElement.getBoundingClientRect().bottom - window.innerHeight + 24;
    const above = slot.current.getBoundingClientRect().top - 96;
    if (below > 0 && above > 0) window.scrollBy({ top: Math.min(below, above) });
  }, [shown]);

  const point = (index, on) => {
    setPointed(on ? index : null);
    wheel.current.lift(index, on);
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape' && chosen !== null) {
      close();
      return;
    }
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const from = cards.current.indexOf(event.target);
    if (!move || from < 0) return;
    event.preventDefault();
    cards.current[(from + move + moreProjects.length) % moreProjects.length].focus({ preventScroll: true });
  };

  const isOpen = chosen !== null;

  return (
    <div className="mt-36 sm:mt-56" onKeyDown={onKeyDown}>
      <h3 className="text-2xl tracking-[-0.03em] sm:text-3xl">{t(ui.work.moreTitle)}</h3>

      <div ref={stage} className="wheel mt-10" data-open={isOpen}>
        {/* Clicking the empty parts of the wheel puts the card back. */}
        <div ref={room} className="wheel-room" onClick={isOpen ? close : undefined} />

        <div className="wheel-scene" role="toolbar" aria-label={t(ui.work.moreTitle)}>
          {moreProjects.map((project, index) => (
            <button
              key={project.title}
              ref={(element) => {
                cards.current[index] = element;
              }}
              type="button"
              className="wheel-card"
              aria-label={`${project.title}, ${project.year}`}
              aria-expanded={index === chosen}
              aria-controls="project-detail"
              tabIndex={index === tabStop ? 0 : -1}
              onClick={() => (index === chosen ? close() : choose(index))}
              onPointerEnter={(event) => event.pointerType === 'mouse' && point(index, true)}
              onPointerLeave={(event) => event.pointerType === 'mouse' && point(index, false)}
              onFocus={(event) => {
                setTabStop(index);
                if (event.target.matches(':focus-visible')) point(index, true);
              }}
              onBlur={() => point(index, false)}
            >
              <span
                className="wheel-face wheel-front"
                style={{ background: project.card.ground, color: project.card.ink, '--name': nameSize(project.card.lines) }}
              >
                <span>
                  {project.card.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </span>
              <span className="wheel-face wheel-back">
                <img src={project.image} alt="" loading="lazy" decoding="async" className="size-full object-cover object-top" />
              </span>
            </button>
          ))}
        </div>

        <p className="wheel-caption" aria-hidden="true">
          {pointed === null ? t(ui.work.pick) : `${moreProjects[pointed].title}, ${moreProjects[pointed].year}`}
        </p>

        <div id="project-detail" className="wheel-detail fold" data-open={isOpen}>
          <div>
            <div ref={slot} className="aspect-video" />
            <div className="wheel-copy" aria-live="polite">
              {shown !== null && <Detail project={moreProjects[shown]} onClose={close} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectWheel;
