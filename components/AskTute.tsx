"use client";

import Link from "next/link";
import TuteFlow from "./TuteFlow";
import { useTute } from "./TuteProvider";
import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";

export default function AskTute() {
  const openTute = useTute();
  const { t } = useLanguage();
  const d = dictionary.askTute;

  return (
    <section id="tute">
      <div className="wrap">
        <div className="tute-intro">
          <div>
            <div className="logline">
              <span className="dot"></span>
              {t(d.eyebrow)}
            </div>
            <h2>{t(d.heading)}</h2>
            <p>{t(d.intro)}</p>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={openTute}>
                {t(d.cta)}
              </button>
              <Link href="/evals" className="btn btn-ghost">{t(d.evalsLink)}</Link>
              <a
                href="https://github.com/TutteOviedo/portfolio-matias-oviedo/tree/main/aws/lambda/tute-handler"
                className="project-link"
                target="_blank"
                rel="noreferrer"
              >
                {t(d.codeLink)}
              </a>
            </div>
          </div>
          <div className="orb">
            <img src="/tute/tute-avatar-hero-waistup.webp" alt="Tute" className="orb-avatar" />
          </div>
        </div>
        <TuteFlow />
      </div>
    </section>
  );
}
