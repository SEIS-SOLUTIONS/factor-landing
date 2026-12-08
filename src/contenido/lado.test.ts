import { describe, expect, it } from "vitest";
import { conLado, leerLado } from "./lado";

describe("leerLado", () => {
  it.each([undefined, "", "x", "FINANCIA", "cliente"])("%j es el lado cliente", (valor) => {
    expect(leerLado(valor)).toBe("cliente");
  });

  it("financia exacto es el lado financia", () => {
    expect(leerLado("financia")).toBe("financia");
  });

  it("con el parámetro repetido manda el primero", () => {
    expect(leerLado(["financia", "cliente"])).toBe("financia");
    expect(leerLado(["cliente", "financia"])).toBe("cliente");
    expect(leerLado([])).toBe("cliente");
  });
});

describe("conLado", () => {
  it("agrega el lado financia a las rutas internas", () => {
    expect(conLado("/factoring", "financia")).toBe("/factoring?lado=financia");
    expect(conLado("/", "financia")).toBe("/?lado=financia");
  });

  it("pone el lado antes del ancla", () => {
    expect(conLado("/#preregistro", "financia")).toBe("/?lado=financia#preregistro");
  });

  it("no toca anclas puras ni enlaces externos", () => {
    expect(conLado("#contacto", "financia")).toBe("#contacto");
    expect(conLado("mailto:contacto@flowis.cl", "financia")).toBe("mailto:contacto@flowis.cl");
    expect(conLado("https://example.com/x", "financia")).toBe("https://example.com/x");
  });

  it("el lado cliente no agrega nada", () => {
    expect(conLado("/", "cliente")).toBe("/");
    expect(conLado("/factoring#escenas", "cliente")).toBe("/factoring#escenas");
  });
});
