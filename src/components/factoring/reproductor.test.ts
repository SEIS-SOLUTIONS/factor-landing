import { describe, expect, it } from "vitest";
import { INICIAL, PASOS, reproductor } from "./reproductor";

describe("reproductor de escenas", () => {
  it("parte en la primera escena y avanzando solo", () => {
    expect(INICIAL).toEqual({ paso: 0, auto: true });
    expect(PASOS).toBe(5);
  });

  it("avanza de a una escena y después de la última vuelve a la primera", () => {
    expect(reproductor({ paso: 0, auto: true }, { tipo: "avanzar" })).toEqual({ paso: 1, auto: true });
    expect(reproductor({ paso: 4, auto: true }, { tipo: "avanzar" })).toEqual({ paso: 0, auto: true });
  });

  it("en pausa no avanza", () => {
    const enPausa = { paso: 2, auto: false };
    expect(reproductor(enPausa, { tipo: "avanzar" })).toBe(enPausa);
  });

  it("elegir una escena la muestra y detiene el avance", () => {
    expect(reproductor({ paso: 0, auto: true }, { tipo: "ir", paso: 3 })).toEqual({ paso: 3, auto: false });
  });

  it("ignora una escena que no existe", () => {
    const estado = { paso: 1, auto: true };
    expect(reproductor(estado, { tipo: "ir", paso: 5 })).toBe(estado);
    expect(reproductor(estado, { tipo: "ir", paso: -1 })).toBe(estado);
    expect(reproductor(estado, { tipo: "ir", paso: 1.5 })).toBe(estado);
  });

  it("pausar y reproducir conservan la escena", () => {
    expect(reproductor({ paso: 2, auto: true }, { tipo: "pausar" })).toEqual({ paso: 2, auto: false });
    expect(reproductor({ paso: 2, auto: false }, { tipo: "reproducir" })).toEqual({ paso: 2, auto: true });
  });
});
