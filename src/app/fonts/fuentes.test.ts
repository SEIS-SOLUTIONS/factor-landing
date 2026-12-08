import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const carpeta = join(process.cwd(), "src/app/fonts");

describe("tipografías servidas desde el repo", () => {
  it.each(["inter-latin-wght-normal.woff2", "space-grotesk-latin-wght-normal.woff2"])(
    "%s existe y es un woff2",
    (archivo) => {
      const cabecera = readFileSync(join(carpeta, archivo)).subarray(0, 4).toString("latin1");
      expect(cabecera).toBe("wOF2");
    },
  );

  it("la carpeta declara la licencia de las tipografías", () => {
    expect(readFileSync(join(carpeta, "LICENCIAS.md"), "utf8")).toContain("OFL-1.1");
  });
});
