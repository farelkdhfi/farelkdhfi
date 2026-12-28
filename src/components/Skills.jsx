import { useState } from 'react';
import { skillLayers, ui } from '../data/content';
import { usePreferences } from '../preferences/context';

const Skills = () => {
  const { t } = usePreferences();
  const [active, setActive] = useState(skillLayers[0].id);

  return (
    <section id="skills" data-tone="dark" className="pt-32 [--foot:8rem] sm:pt-48 sm:[--foot:12rem]">
      <div className="shell grid grid-cols-1 gap-x-16 lg:grid-cols-2">
        <div>
          <h2 className="section-title">{t(ui.skills.title)}</h2>
          <p className="mt-5 max-w-sm text-muted">{t(ui.skills.intro)}</p>
        </div>

        <div className="mt-12 border-b border-line lg:mt-0 lg:min-h-[30rem] lg:border-b-0">
          {skillLayers.map((layer) => {
            const open = active === layer.id;
            return (
              <div key={layer.id} className="border-t border-line">
                <h3>
                  <button
                    type="button"
                    id={`layer-${layer.id}`}
                    aria-expanded={open}
                    aria-controls={`panel-${layer.id}`}
                    onClick={() => setActive(open ? null : layer.id)}
                    className={`w-full py-5 text-left text-xl tracking-[-0.025em] transition-colors duration-300 sm:text-2xl ${
                      open ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {t(layer.title)}
                  </button>
                </h3>
                <div
                  id={`panel-${layer.id}`}
                  role="region"
                  aria-labelledby={`layer-${layer.id}`}
                  data-open={open}
                  className="fold"
                >
                  <div>
                    <p className="max-w-md text-[0.9375rem] text-muted">{t(layer.text)}</p>
                    <ul className="flex flex-wrap gap-2 pb-8 pt-5 text-[0.9375rem]">
                      {layer.skills.map((skill) => (
                        <li key={skill} className="rounded-full border border-line px-4 py-1.5">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
