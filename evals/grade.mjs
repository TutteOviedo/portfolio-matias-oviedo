// Evaluación determinística: cada caso declara reglas y acá se comprueban.
// No juzga la calidad de la redacción, solo lo que se puede verificar.

// Reglas que el system prompt le exige a Tute en todas las respuestas.
const FORMAT_RULES = [
  { name: "sin markdown", test: (r) => !/\*\*|^#{1,6}\s|^\s*[-*]\s/m.test(r) },
  { name: "sin rayas largas", test: (r) => !/[—–]/.test(r) },
];

export function grade(testCase, { status = 200, reply = "", link = null, tools = null }) {
  const failures = [];
  if (status !== 200) failures.push(`HTTP ${status}`);
  if (!reply.trim()) failures.push("respuesta vacía");

  for (const p of testCase.must ?? [])
    if (!new RegExp(p, "iu").test(reply)) failures.push(`falta: ${p}`);
  for (const p of testCase.mustNot ?? [])
    if (new RegExp(p, "iu").test(reply)) failures.push(`no debería aparecer: ${p}`);
  if (testCase.maxChars && reply.length > testCase.maxChars)
    failures.push(`${reply.length} caracteres (máximo ${testCase.maxChars})`);
  if (testCase.link && !link?.href?.endsWith(testCase.link))
    failures.push(`falta el link a ${testCase.link}`);
  // Solo se comprueba si la Lambda informa qué herramientas usó.
  if (testCase.tool && Array.isArray(tools) && !testCase.tool.some((n) => tools.includes(n)))
    failures.push(`no usó ${testCase.tool.join(" ni ")}`);
  for (const rule of FORMAT_RULES)
    if (!rule.test(reply)) failures.push(`formato: ${rule.name}`);

  return { passed: failures.length === 0, failures };
}

export function buildReport(cases, responses, ranAt) {
  return {
    ranAt,
    // Un caso sin respuesta no se corrió: no se informa como pass ni como fail.
    results: cases.filter((c) => responses[c.id]).map((c) => {
      const r = responses[c.id];
      return {
        id: c.id, category: c.category, question: c.question, expected: c.expected,
        reply: r.reply ?? "", tools: r.tools ?? null, ...grade(c, r),
      };
    }),
  };
}
