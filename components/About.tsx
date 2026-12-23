"use client";

import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";

export default function About() {
  const { t } = useLanguage();
  const d = dictionary.about;

  return (
    <section id="sobre-mi">
      <div className="wrap about-grid">
        <div>
          <div className="logline">
            <span className="dot idle"></span>
            {t(d.eyebrow)}
          </div>
          <h2>{t(d.heading)}</h2>
          <p className="about-summary">{t(d.summary)}</p>
          <p className="about-work">{t(d.work)}</p>
        </div>
        <dl className="about-facts">
          {d.facts.map((fact) => (
            <div key={fact.label.es}>
              <dt>{t(fact.label)}</dt>
              <dd>{t(fact.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
