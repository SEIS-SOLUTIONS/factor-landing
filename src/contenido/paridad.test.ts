import { describe, expect, it } from "vitest";
import { FACTORING } from "./factoring";
import { HOME } from "./home";
import { LADOS } from "./lado";

/** Reduce un contenido a su forma (claves y tipos) para comparar un lado con el otro. */
const forma = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(forma);
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    return Object.fromEntries(Object.keys(o).sort().map((k) => [k, forma(o[k])]));
  }
  return typeof v;
};

const textos = (v: unknown): string[] => {
  if (typeof v === "string") return [v];
  if (Array.isArray(v)) return v.flatMap(textos);
  if (v && typeof v === "object") return Object.values(v).flatMap(textos);
  return [];
};

describe("los dos lados tienen las mismas piezas", () => {
  it("home: misma forma salvo las puertas", () => {
    const { puertas: a, ...cliente } = HOME.cliente;
    const { puertas: b, ...financia } = HOME.financia;
    expect(forma(financia)).toEqual(forma(cliente));
    expect(a).toHaveLength(2);
    expect(b).toHaveLength(2);
  });

  it("servicio: misma forma", () => {
    expect(forma(FACTORING.financia)).toEqual(forma(FACTORING.cliente));
  });

  it.each(LADOS)("%s: 4 ideas, 5 pasos con su escena, 6 «incluye» y 4 preguntas", (lado) => {
    expect(HOME[lado].ideas).toHaveLength(4);
    expect(FACTORING[lado].pasos).toHaveLength(5);
    expect(FACTORING[lado].escenas).toHaveLength(5);
    expect(FACTORING[lado].incluye).toHaveLength(6);
    expect(FACTORING[lado].faq).toHaveLength(4);
  });
});

describe("reglas de texto del producto", () => {
  // Solo lo que la persona lee: los destinos de enlace (`#preregistro-ejecutiva` es un ancla que ya existía) no cuentan.
  const esEnlace = (t: string) => t.startsWith("#") || t.startsWith("/");
  const todos = [...textos(HOME), ...textos(FACTORING)].filter((t) => !esEnlace(t));

  it("no dice «ejecutiva»: el término es «ejecutivo comercial»", () => {
    expect(todos.filter((t) => /ejecutiva/i.test(t))).toEqual([]);
  });

  it("el cliente elige o contacta, no «acepta»", () => {
    expect(todos.filter((t) => /\bacept/i.test(t))).toEqual([]);
  });

  it("no promete ni muestra tasas", () => {
    expect(todos.filter((t) => /\btasas?\b/i.test(t))).toEqual([]);
  });

  it("la respuesta sobre qué facturas se pueden publicar parte con la regla del crédito", () => {
    expect(FACTORING.cliente.faq[0].a).toMatch(
      /^Facturas emitidas a crédito\. No se pueden financiar facturas al contado\./,
    );
  });

  it("el ejemplo usa 99 % en los dos lados y en las dos páginas", () => {
    const con99 = (v: unknown) => textos(v).some((t) => t.includes("99 %"));
    for (const lado of LADOS) {
      expect(con99(HOME[lado])).toBe(true);
      expect(textos(HOME[lado]).some((t) => t.includes("96,4"))).toBe(false);
      expect(textos(FACTORING[lado]).some((t) => t.includes("96,4"))).toBe(false);
    }
  });
});
