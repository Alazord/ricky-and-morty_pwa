import { describe, expect, it } from "vitest";
import { parseEpisodeCode, parseId, parsePage, parseSearch } from "./params";

describe("parseId", () => {
  it.each([
    ["1", "1"],
    ["rick-sanchez-1", "1"],
    ["42", "42"],
    ["0", null],
    ["abc", null],
    ["1.5", null],
  ])("parses %s", (segment, expected) => {
    expect(parseId(segment)).toBe(expected);
  });
});

describe("parsePage", () => {
  it.each([
    [undefined, 1],
    ["3", 3],
    [["4", "5"], 4],
    ["0", 1],
    ["-2", 1],
    ["two", 1],
  ])("parses %s", (value, expected) => {
    expect(parsePage(value)).toBe(expected);
  });
});

describe("parseSearch", () => {
  it("trims and takes the first value", () => {
    expect(parseSearch("  morty ")).toBe("morty");
    expect(parseSearch(["rick", "morty"])).toBe("rick");
    expect(parseSearch(undefined)).toBe("");
  });
});

describe("parseEpisodeCode", () => {
  it("splits season and episode", () => {
    expect(parseEpisodeCode("S02E10")).toEqual({ season: 2, episode: 10 });
    expect(parseEpisodeCode("Pilot")).toBeNull();
  });
});
