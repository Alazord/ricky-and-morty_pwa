import type { Metadata } from "next";
import { CharacterGrid } from "@/components/character-grid";
import { EmptyState } from "@/components/empty-state";
import { Pagination } from "@/components/pagination";
import { SearchForm } from "@/components/search-form";
import { getCharacters } from "@/lib/api";
import { parsePage, parseSearch } from "@/lib/params";

export const metadata: Metadata = { title: "Characters" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function CharactersPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const page = parsePage(params.page);
  const name = parseSearch(params.name);
  const { info, results } = await getCharacters(page, name);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Characters</h1>
          <p className="text-muted">{info.count} characters</p>
        </div>
        <div className="sm:w-96">
          <SearchForm action="/characters" defaultValue={name} label="Search characters" />
        </div>
      </div>
      {results.length ? (
        <CharacterGrid characters={results} />
      ) : (
        <EmptyState title="No characters found">Try a different name.</EmptyState>
      )}
      <Pagination basePath="/characters" info={info} page={page} name={name} />
    </div>
  );
}
