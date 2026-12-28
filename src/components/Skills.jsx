import { useEffect, useState } from 'react';
import { setStageLayer } from '../liquid/stage';
import { skillLayers, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import LiquidStage from './LiquidStage';

const Skills = () => {
  const { t } = usePreferences();
  const [active, setActive] = useState(skillLayers[0].id);

  useEffect(() => setStageLayer(active), [active]);

  return (
    <section id="skills" data-tone="dark" className="py-28 sm:py-40">
      <div className="shell grid grid-cols-1 gap-x-16 lg:grid-cols-2">
        <div className="lg:col-start-2 lg:row-start-1">
          <h2 className="section-title">{t(ui.skills.title)}</h2>
          <p className="mt-6 max-w-md text-lg text-muted">{t(ui.skills.intro)}</p>
        </div>

        <LiquidStage
          mode="about"
          className="my-8 h-[23rem] sm:h-[30rem] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:my-0 lg:h-[46rem]"
        />

        <div className="border-b border-line lg:col-start-2 lg:mt-16 lg:min-h-[32rem] lg:border-b-0">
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
                    className={`w-full py-5 text-left text-3xl tracking-[-0.04em] transition-colors duration-300 sm:text-4xl ${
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
                    <p className="max-w-lg text-muted">{t(layer.text)}</p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-1.5 pb-8 pt-5 text-lg">
                      {layer.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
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
