import { describe, expect, it } from "vitest";
import { partesRuta } from "../src/base";

describe("partesRuta", () => {
  it("devuelve las partes por debajo de /agi", () => {
    expect(partesRuta("/agi")).toEqual([]);
    expect(partesRuta("/agi/")).toEqual([]);
    expect(partesRuta("/agi/p/abc123/kike")).toEqual(["p", "abc123", "kike"]);
    expect(partesRuta("/agi/api/partidas")).toEqual(["api", "partidas"]);
  });

  it("rechaza rutas fuera del prefijo", () => {
    expect(partesRuta("/")).toBeNull();
    expect(partesRuta("/gm")).toBeNull();
    expect(partesRuta("/agitar")).toBeNull();
  });
});
