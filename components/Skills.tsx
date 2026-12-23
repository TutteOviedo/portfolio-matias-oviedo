"use client";

import PlayToggle from "./PlayToggle";
import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";
import { useAutoStep } from "@/lib/useAutoStep";

const GROUPS = dictionary.skills.groups;
const KEYS = GROUPS.flatMap((group) => [...group.keys]);

// El stack como un teclado: cada tecla cuenta en la pantalla para qué uso esa
// tecnología.
export default function Skills() {
  const { t } = useLanguage();
  const d = dictionary.skills;
  const { ref, step, playing, running, pick, toggle } = useAutoStep<HTMLDivElement>(KEYS.length, 2800);
  const current = KEYS[step];

  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head">
          <div className="logline">
            <span className="dot idle"></span>
            {t(d.eyebrow)}
          </div>
          <h2>{t(d.heading)}</h2>
          <p>{t(d.intro)}</p>
        </div>

        <div className={`keyboard${running ? "" : " paused"}`} ref={ref}>
          <div className="key-screen">
            <div aria-live={playing ? "off" : "polite"}>
              <div key={step}>
                <p className="key-name">
                  {t(current.name)}
                  <span className="cursor" aria-hidden="true"></span>
                </p>
                <p className="key-use">{t(current.use)}</p>
              </div>
            </div>
            <PlayToggle playing={playing} onToggle={toggle} />
          </div>

          {GROUPS.map((group) => (
            <div className="key-group" key={group.title.es}>
              <h3>{t(group.title)}</h3>
              <div className="key-row">
                {group.keys.map((key) => {
                  const index = KEYS.indexOf(key);
                  return (
                    <button
                      type="button"
                      className="keycap"
                      key={key.name.es}
                      aria-pressed={index === step}
                      onClick={() => pick(index)}
                    >
                      {t(key.name)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
