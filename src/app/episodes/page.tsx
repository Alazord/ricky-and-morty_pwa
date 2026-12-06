import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";
import { EpisodeList } from "@/components/episode-list";
import { Pagination } from "@/components/pagination";
import { SearchForm } from "@/components/search-form";
import { getEpisodes } from "@/lib/api";
import { parsePage, parseSearch } from "@/lib/params";

export const metadata: Metadata = { title: "Episodes" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function EpisodesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const page = parsePage(params.page);
  const name = parseSearch(params.name);
  const { info, results } = await getEpisodes(page, name);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Episodes</h1>
          <p className="text-muted">{info.count} episodes</p>
        </div>
        <div className="sm:w-96">
          <SearchForm action="/episodes" defaultValue={name} label="Search episodes" />
        </div>
      </div>
      {results.length ? (
        <EpisodeList episodes={results} />
      ) : (
        <EmptyState title="No episodes found">Try a different name.</EmptyState>
      )}
      <Pagination basePath="/episodes" info={info} page={page} name={name} />
    </div>
  );
}
