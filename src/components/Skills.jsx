import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { skillLayers, ui } from '../data/content';
import { usePreferences } from '../preferences/context';
import { setStageLayer, setStagePick } from '../three/stage';
import StackStage from './StackStage';

const Skills = () => {
  const { t } = usePreferences();
  const [active, setActive] = useState(skillLayers[0].id);

  useEffect(() => setStageLayer(active), [active]);
  useEffect(() => {
    setStagePick(setActive);
    return () => setStagePick(null);
  }, []);

  return (
    <section id="skills" className="border-t border-line py-24 sm:py-32">
      <div className="shell grid gap-x-16 lg:grid-cols-2">
        <div className="lg:col-start-2 lg:row-start-1">
          <h2 className="section-title">{t(ui.skills.title)}</h2>
          <p className="mt-5 max-w-lg text-lg text-muted">{t(ui.skills.intro)}</p>
        </div>

        <StackStage
          mode="about"
          className="my-6 h-[24rem] sm:h-[30rem] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:-ml-10 lg:my-0 lg:h-[44rem]"
        />

        <div className="border-b border-line lg:col-start-2 lg:mt-12 lg:min-h-[31rem] lg:border-b-0">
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
                    className={`flex w-full items-center justify-between gap-6 py-5 text-left text-2xl font-medium tracking-tight transition-colors ${
                      open ? 'text-accent' : 'hover:text-accent'
                    }`}
                  >
                    {t(layer.title)}
                    <Plus
                      size={22}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
                    />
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
                    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 pb-7 pt-4 font-medium">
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
