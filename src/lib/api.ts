import "server-only";

const API_URL = "https://rickandmortyapi.com/graphql";
// The API's data rarely changes, so responses are cached for a day.
const REVALIDATE_SECONDS = 60 * 60 * 24;

export type CharacterStatus = "Alive" | "Dead" | "unknown";

export interface PageInfo {
  count: number;
  pages: number;
  next: number | null;
  prev: number | null;
}

export interface Page<T> {
  info: PageInfo;
  results: T[];
}

export interface CharacterSummary {
  id: string;
  name: string;
  image: string;
  status: CharacterStatus;
  species: string;
}

export interface EpisodeSummary {
  id: string;
  name: string;
  episode: string;
  air_date: string;
}

export interface Character extends CharacterSummary {
  type: string;
  gender: string;
  origin: { name: string };
  location: { name: string };
  episode: EpisodeSummary[];
}

export interface Episode extends EpisodeSummary {
  characters: CharacterSummary[];
}

interface GraphQLResponse<T> {
  data?: T | null;
  errors?: { message: string }[];
}

export const EMPTY_PAGE: Page<never> = {
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
};

export async function query<T>(
  document: string,
  variables: Record<string, unknown>,
): Promise<T | null> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: document, variables }),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`Rick and Morty API responded with ${response.status}`);
  }

  const { data, errors } = (await response.json()) as GraphQLResponse<T>;
  if (errors?.length) {
    // The API answers "404: Not Found" when a search or id matches nothing.
    if (errors.every((error) => error.message.includes("404"))) return null;
    throw new Error(errors.map((error) => error.message).join("; "));
  }
  return data ?? null;
}

const CHARACTER_SUMMARY = "id name image status species";
const EPISODE_SUMMARY = "id name episode air_date";
const PAGE_INFO = "info { count pages next prev }";

export async function getCharacters(page: number, name = ""): Promise<Page<CharacterSummary>> {
  const data = await query<{ characters: Page<CharacterSummary> | null }>(
    `query Characters($page: Int, $name: String) {
      characters(page: $page, filter: { name: $name }) {
        ${PAGE_INFO}
        results { ${CHARACTER_SUMMARY} }
      }
    }`,
    { page, name },
  );
  return data?.characters ?? EMPTY_PAGE;
}

export async function getCharacter(id: string): Promise<Character | null> {
  const data = await query<{ character: Character | null }>(
    `query Character($id: ID!) {
      character(id: $id) {
        ${CHARACTER_SUMMARY}
        type gender
        origin { name }
        location { name }
        episode { ${EPISODE_SUMMARY} }
      }
    }`,
    { id },
  );
  return data?.character ?? null;
}

export async function getEpisodes(page: number, name = ""): Promise<Page<EpisodeSummary>> {
  const data = await query<{ episodes: Page<EpisodeSummary> | null }>(
    `query Episodes($page: Int, $name: String) {
      episodes(page: $page, filter: { name: $name }) {
        ${PAGE_INFO}
        results { ${EPISODE_SUMMARY} }
      }
    }`,
    { page, name },
  );
  return data?.episodes ?? EMPTY_PAGE;
}

export async function getEpisode(id: string): Promise<Episode | null> {
  const data = await query<{ episode: Episode | null }>(
    `query Episode($id: ID!) {
      episode(id: $id) {
        ${EPISODE_SUMMARY}
        characters { ${CHARACTER_SUMMARY} }
      }
    }`,
    { id },
  );
  return data?.episode ?? null;
}
