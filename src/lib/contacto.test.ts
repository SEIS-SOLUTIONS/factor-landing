import { describe, expect, it } from "vitest";
import { leerContacto } from "./contacto";

const formulario = (cambios: Record<string, string | null> = {}): FormData => {
  const base: Record<string, string | null> = {
    nombre: "Ana Pérez",
    correo: "ana@example.com",
    tipo: "CONSULTA",
    mensaje: "Quiero saber cómo funciona.",
    ...cambios,
  };
  const fd = new FormData();
  for (const [k, v] of Object.entries(base)) if (v !== null) fd.set(k, v);
  return fd;
};

const camposDe = (fd: FormData) => {
  const r = leerContacto(fd);
  return "campos" in r ? Object.keys(r.campos).sort() : [];
};

describe("leerContacto", () => {
  it("acepta el mínimo: nombre, correo, tipo y mensaje", () => {
    const r = leerContacto(formulario());
    expect(r).toEqual({
      datos: {
        nombre: "Ana Pérez",
        rut: null,
        correo: "ana@example.com",
        telefono: null,
        tipo: "CONSULTA",
        mensaje: "Quiero saber cómo funciona.",
        origen: null,
      },
    });
  });

  it("guarda el correo en minúsculas y recorta los espacios", () => {
    const r = leerContacto(formulario({ correo: "  ANA@Example.COM ", nombre: "  Ana Pérez  " }));
    expect("datos" in r && r.datos.correo).toBe("ana@example.com");
    expect("datos" in r && r.datos.nombre).toBe("Ana Pérez");
  });

  it.each(["CONSULTA", "RECLAMO", "SUGERENCIA"])("acepta el tipo %s", (tipo) => {
    expect(camposDe(formulario({ tipo }))).toEqual([]);
  });

  it("rechaza un tipo fuera del catálogo o ausente", () => {
    expect(camposDe(formulario({ tipo: "OTRO" }))).toEqual(["tipo"]);
    expect(camposDe(formulario({ tipo: null }))).toEqual(["tipo"]);
  });

  it("el mensaje va de 10 a 2000 caracteres", () => {
    expect(camposDe(formulario({ mensaje: "x".repeat(9) }))).toEqual(["mensaje"]);
    expect(camposDe(formulario({ mensaje: "x".repeat(10) }))).toEqual([]);
    expect(camposDe(formulario({ mensaje: "x".repeat(2000) }))).toEqual([]);
    expect(camposDe(formulario({ mensaje: "x".repeat(2001) }))).toEqual(["mensaje"]);
  });

  it("el RUT es opcional, pero si viene debe ser válido y sale normalizado", () => {
    expect(camposDe(formulario({ rut: "12.345.678-9" }))).toEqual(["rut"]);
    const r = leerContacto(formulario({ rut: "76.354.771-K" }));
    expect("datos" in r && r.datos.rut).toBe("76354771-K");
  });

  it("el teléfono es opcional, pero si viene tiene entre 8 y 20 caracteres", () => {
    expect(camposDe(formulario({ telefono: "123" }))).toEqual(["telefono"]);
    const r = leerContacto(formulario({ telefono: "+56 9 1234 5678" }));
    expect("datos" in r && r.datos.telefono).toBe("+56 9 1234 5678");
  });

  it("marca juntos todos los campos con error", () => {
    expect(camposDe(formulario({ nombre: "A", correo: "ana-sin-arroba", mensaje: "" }))).toEqual([
      "correo",
      "mensaje",
      "nombre",
    ]);
  });

  it("registra de qué lado del sitio vino el mensaje", () => {
    const r = leerContacto(formulario({ lado: "financia" }));
    expect("datos" in r && r.datos.origen).toEqual({ lado: "financia" });
    const otro = leerContacto(formulario({ lado: "cualquier-cosa" }));
    expect("datos" in otro && otro.datos.origen).toBeNull();
  });
});
