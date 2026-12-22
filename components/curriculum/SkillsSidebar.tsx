"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";

export default function SkillsSidebar() {
  const { t } = useLanguage();
  const d = dictionary.curriculum.skills;

  return (
    <>
      <div className="fade-up delay-3">
        <div className="section-label">{t(d.skillsLabel)}</div>
        <div className="skills-block">
          <div className="tag-list">
            {d.items.map((skill, i) => (
              <span className="tag" key={i}>
                {t(skill)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="fade-up delay-4 mt-4">
        <div className="section-label">{t(d.languagesLabel)}</div>
        <div className="skills-block">
          <div className="tag-list">
            {d.languages.map((lang, i) => (
              <span className="tag" key={i}>
                {t(lang)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="fade-up delay-5 mt-4">
        <div className="section-label">{t(d.methodologiesLabel)}</div>
        <div className="skills-block">
          <div className="tag-list">
            {d.methodologies.map((m, i) => (
              <span className="tag" key={i}>
                {t(m)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
