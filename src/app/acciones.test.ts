import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { darDeBaja } from "./acciones";

const permitir = vi.hoisted(() => vi.fn());
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "cf-connecting-ip": "203.0.113.9" }) }));
vi.mock("@/lib/limite", () => ({ permitirIntento: permitir }));

const pedir = (cambios: Record<string, string> = {}) => {
  const fd = new FormData();
  for (const [k, v] of Object.entries({ correo: " Ana@Empresa.CL ", ...cambios })) fd.set(k, v);
  return darDeBaja({ estado: "inicial" }, fd);
};

describe("darDeBaja", () => {
  const red = vi.fn();
  beforeEach(() => {
    red.mockReset().mockResolvedValue({ status: 202 });
    permitir.mockReset().mockReturnValue(true);
    vi.stubGlobal("fetch", red);
    vi.stubEnv("MS_CORE_URL", "http://core:3001/");
    vi.stubEnv("LANDING_SERVICE_TOKEN", "token");
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("envía a ms-core solo el correo, en minúsculas y con el token", async () => {
    expect(await pedir()).toEqual({ estado: "ok" });
    const [url, opciones] = red.mock.calls[0];
    expect(url).toBe("http://core:3001/internal/preregistro/baja");
    expect(opciones.headers["x-landing-token"]).toBe("token");
    expect(JSON.parse(opciones.body)).toEqual({ correo: "ana@empresa.cl" });
  });

  it("un correo incompleto se marca sin llamar a ms-core ni gastar un intento", async () => {
    expect(await pedir({ correo: "ana@" })).toMatchObject({ estado: "error", campo: true });
    expect(permitir).not.toHaveBeenCalled();
    expect(red).not.toHaveBeenCalled();
  });

  it("tiene su propio cupo de intentos y avisa cuando se agota", async () => {
    permitir.mockReturnValue(false);
    expect(await pedir()).toMatchObject({ estado: "error" });
    expect(permitir).toHaveBeenCalledWith("baja:203.0.113.9");
    expect(red).not.toHaveBeenCalled();
  });

  it("si el campo trampa viene lleno responde ok sin llamar a ms-core", async () => {
    expect(await pedir({ sitio_web: "http://spam" })).toEqual({ estado: "ok" });
    expect(red).not.toHaveBeenCalled();
  });

  it.each([
    ["ms-core falla", () => red.mockResolvedValue({ status: 503 })],
    ["no hay red", () => red.mockRejectedValue(new TypeError("fetch failed"))],
    ["falta configuración", () => vi.stubEnv("LANDING_SERVICE_TOKEN", "")],
  ])("nunca dice que quedó de baja si %s", async (_caso, preparar) => {
    preparar();
    const r = await pedir();
    expect(r).toMatchObject({ estado: "error" });
    expect(r).not.toHaveProperty("campo");
  });
});
