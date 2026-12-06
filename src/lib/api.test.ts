import { afterEach, describe, expect, it, vi } from "vitest";
import { EMPTY_PAGE, getCharacter, getCharacters, getEpisodes } from "./api";

vi.mock("server-only", () => ({}));

function mockResponse(body: unknown, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("api", () => {
  it("sends the page and name filter and returns the page of characters", async () => {
    const characters = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: "1", name: "Rick Sanchez", image: "x.png", status: "Alive", species: "Human" }],
    };
    const fetchMock = mockResponse({ data: { characters } });

    await expect(getCharacters(2, "rick")).resolves.toEqual(characters);

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://rickandmortyapi.com/graphql");
    expect(JSON.parse(init.body as string).variables).toEqual({ page: 2, name: "rick" });
  });

  it("returns an empty page when the API answers 404 for a search", async () => {
    mockResponse({ data: { episodes: null }, errors: [{ message: "404: Not Found" }] });

    await expect(getEpisodes(1, "nothing")).resolves.toEqual(EMPTY_PAGE);
  });

  it("returns null for an unknown character", async () => {
    mockResponse({ data: { character: null } });

    await expect(getCharacter("99999")).resolves.toBeNull();
  });

  it("throws on other GraphQL errors", async () => {
    mockResponse({ errors: [{ message: "Syntax Error" }] });

    await expect(getCharacter("1")).rejects.toThrow("Syntax Error");
  });

  it("throws when the request fails", async () => {
    mockResponse({}, 500);

    await expect(getCharacters(1)).rejects.toThrow("500");
  });
});
