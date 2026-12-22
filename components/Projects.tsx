"use client";

import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";

export default function Projects() {
  const { t } = useLanguage();
  const d = dictionary.projects;

  return (
    <section id="proyectos">
      <div className="wrap">
        <div className="section-head">
          <div className="logline">
            <span className="dot idle"></span>
            {t(d.eyebrow)}
          </div>
          <h2>{t(d.heading)}</h2>
          <p>{t(d.intro)}</p>
        </div>
        <div className="project-grid">
          {d.items.map((project) => (
            <div className="project-card" key={project.title.es}>
              <div className="project-tag">{t(project.tag)}</div>
              <h3>{t(project.title)}</h3>
              <p>{t(project.desc)}</p>
              <div className="tag-row">
                {project.stack.map((tech) => (
                  <span className="tag" key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.links.map((link) => (
                  <a href={link.href} className="project-link" key={link.href}>
                    {t(link.label)}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
