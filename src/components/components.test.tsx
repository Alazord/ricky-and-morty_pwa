import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CharacterGrid } from "./character-grid";
import { EpisodeList } from "./episode-list";
import { Pagination, pageHref } from "./pagination";

describe("pageHref", () => {
  it("keeps the search and leaves out page 1", () => {
    expect(pageHref("/characters", 1, "")).toBe("/characters");
    expect(pageHref("/characters", 1, "rick")).toBe("/characters?name=rick");
    expect(pageHref("/episodes", 3, "pilot run")).toBe("/episodes?name=pilot+run&page=3");
  });
});

describe("Pagination", () => {
  it("renders nothing for a single page", () => {
    const { container } = render(
      <Pagination basePath="/characters" page={1} name="" info={{ count: 3, pages: 1, next: null, prev: null }} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("links to the previous and next pages", () => {
    render(<Pagination basePath="/characters" page={2} name="rick" info={{ count: 60, pages: 3, next: 3, prev: 1 }} />);

    expect(screen.getByRole("link", { name: "Previous" })).toHaveAttribute("href", "/characters?name=rick");
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute("href", "/characters?name=rick&page=3");
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument();
  });
});

describe("CharacterGrid", () => {
  it("links each character to its page", () => {
    render(
      <CharacterGrid
        characters={[
          {
            id: "1",
            name: "Rick Sanchez",
            image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
            status: "Alive",
            species: "Human",
          },
        ]}
      />,
    );

    expect(screen.getByRole("link", { name: /Rick Sanchez/ })).toHaveAttribute("href", "/character/1");
    expect(screen.getByText("Alive - Human")).toBeInTheDocument();
  });
});

describe("EpisodeList", () => {
  it("links each episode to its page", () => {
    render(<EpisodeList episodes={[{ id: "1", name: "Pilot", episode: "S01E01", air_date: "December 2, 2013" }]} />);

    expect(screen.getByRole("link", { name: /Pilot/ })).toHaveAttribute("href", "/episode/1");
  });
});
