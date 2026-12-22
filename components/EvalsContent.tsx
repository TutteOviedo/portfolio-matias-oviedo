"use client";

import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";
import report from "@/evals/results.json";

// Los resultados salen de evals/results.json, que genera `npm run evals`
// llamando al backend real. Acá no se escribe ningún resultado a mano.
type EvalResult = {
  id: string;
  category: string;
  question: string;
  expected: string;
  reply: string;
  tools: string[] | null;
  passed: boolean;
  failures: string[];
};

const RESULTS = report.results as EvalResult[];
const PASSED = RESULTS.filter((r) => r.passed).length;

export default function EvalsContent() {
  const { t, lang } = useLanguage();
  const d = dictionary.evals;

  const categories = [
    { key: "bounds", title: t(d.boundsTitle), description: t(d.boundsDesc) },
    { key: "facts", title: t(d.factsTitle), description: t(d.factsDesc) },
    { key: "tools", title: t(d.toolsTitle), description: t(d.toolsDesc) },
    { key: "tone", title: t(d.toneTitle), description: t(d.toneDesc) },
  ];

  const ranAt = new Date(report.ranAt).toLocaleDateString(lang === "en" ? "en-US" : "es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Argentina/Buenos_Aires",
  });

  return (
    <section id="evals">
      <div className="wrap">
        <div className="section-head">
          <div className="logline">
            <span className="dot"></span>
            {t(d.lastRun)}: {ranAt}
          </div>
          <h1>{t(d.heading)}</h1>
          <p>{t(d.intro)}</p>
          <p>{t(d.method)}</p>
        </div>

        <div className="evals-summary">
          <span className="count">
            {PASSED}
            <span className="total">/{RESULTS.length}</span>
          </span>
          <span className="label">{t(d.passLabel)}</span>
        </div>

        <div className="evals-grid">
          {categories.map((category) => (
            <div className="eval-category" key={category.key}>
              <h3>{category.title}</h3>
              <p className="eval-category-desc">{category.description}</p>
              {RESULTS.filter((r) => r.category === category.key).map((r) => (
                <details className={`eval-case${r.passed ? "" : " fail"}`} key={r.id}>
                  <summary>
                    <span className="eval-dot"></span>
                    <span className="eval-question">{r.question}</span>
                    <span className="eval-status">{r.passed ? "pass" : "fail"}</span>
                    <span className="eval-caret">›</span>
                  </summary>
                  <div className="eval-detail">
                    {r.tools?.map((tool, i) => (
                      <span className="eval-tool" key={i}>{tool}</span>
                    ))}
                    <p className="eval-reply">{r.reply}</p>
                    <p><strong>{t(d.expected)}:</strong> {r.expected}</p>
                    {!r.passed && (
                      <p><strong>{t(d.failed)}:</strong> {r.failures.join("; ")}</p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          ))}
        </div>

        <a
          href="https://github.com/TutteOviedo/portfolio-matias-oviedo/tree/main/evals"
          className="project-link"
          target="_blank"
          rel="noreferrer"
        >
          {t(d.codeLink)}
        </a>
      </div>
    </section>
  );
}
