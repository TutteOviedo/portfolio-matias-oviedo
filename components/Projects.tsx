"use client";

import { Piece, PieceKind } from "./Isometric";
import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";

// Lugares de la grilla: los que no ocupa un proyecto quedan reservados.
const SLOTS: PieceKind[] = ["rack", "db", "chip"];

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
          {SLOTS.slice(d.items.length).map((kind, i) => (
            <div className="project-card project-slot" key={kind}>
              <svg viewBox="-90 -125 180 180" aria-hidden="true">
                <Piece kind={kind} cx={0} cy={0} />
              </svg>
              <div className="project-tag">{t(d.soon)}</div>
              {/* Tute es el 01. */}
              <h3>{t(d.slot)} {String(d.items.length + i + 2).padStart(2, "0")}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
