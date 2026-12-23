"use client";

import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";

export default function Hero() {
  const { t } = useLanguage();
  const d = dictionary.hero;

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="logline">
            <span className="dot"></span>
            {t(d.eyebrow)}
          </div>
          <h1>
            {t(d.titleLead)}
            <span>{t(d.titleAccent)}</span>
            {t(d.titleRest)}
          </h1>
          <p className="lead">{t(d.lead)}</p>
          <div className="hero-cta">
            <a href="#proyectos" className="btn btn-primary">{t(d.ctaProjects)}</a>
            <a href="/curriculum" className="btn btn-ghost">{t(d.ctaCv)}</a>
          </div>
        </div>
        {/*
          El Hero va sin columna visual a la derecha: el bloque de texto ocupa
          todo el ancho del .wrap (ver `.hero-grid` en app/globals.css). El
          único Tute del sitio es el widget flotante de la esquina (TuteWidget).
        */}
      </div>
    </section>
  );
}
