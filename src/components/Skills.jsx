import { useState } from 'react';
import { skillLayers, ui } from '../data/content';
import { usePreferences } from '../preferences/context';

const Skills = () => {
  const { t } = usePreferences();
  const [active, setActive] = useState(skillLayers[0].id);

  return (
    <section id="skills" data-tone="dark" className="pt-28 [--foot:6rem] sm:pt-36 sm:[--foot:9rem]">
      <div className="shell axis">
        <div>
          <h2 className="section-title">{t(ui.skills.title)}</h2>
          <p className="mt-4 max-w-xs text-sm text-muted">{t(ui.skills.intro)}</p>
        </div>

        <div className="mt-12 border-b border-line lg:mt-0 lg:min-h-[26rem] lg:border-b-0 lg:[&>:first-child]:border-t-0 lg:[&>:first-child_button]:pt-1">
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
                    className={`w-full py-5 text-left text-lg tracking-[-0.02em] transition-colors duration-300 sm:text-xl ${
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
                    <p className="max-w-md text-xs text-muted sm:text-sm">{t(layer.text)}</p>
                    <ul className="flex flex-wrap gap-2 pb-8 pt-5 text-xs sm:text-sm">
                      {layer.skills.map((skill) => (
                        <li key={skill} className="rounded-full border border-line px-3.5 py-1">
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
