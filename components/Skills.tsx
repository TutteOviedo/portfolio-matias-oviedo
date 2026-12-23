"use client";

import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";

export default function Skills() {
  const { t } = useLanguage();
  const d = dictionary.skills;

  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head">
          <div className="logline">
            <span className="dot idle"></span>
            {t(d.eyebrow)}
          </div>
          <h2>{t(d.heading)}</h2>
        </div>
        <div className="skills-grid">
          {d.groups.map((group) => (
            <div className="skill-card" key={group.title.es}>
              <h3>
                <span className="dot"></span>
                {t(group.title)}
              </h3>
              <div className="tag-row">
                {group.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
