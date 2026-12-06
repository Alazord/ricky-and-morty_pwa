import Image from "next/image";
import Link from "next/link";
import type { CharacterSummary } from "@/lib/api";
import { StatusBadge } from "./status-badge";

export function CharacterGrid({ characters }: { characters: CharacterSummary[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {characters.map((character) => (
        <li key={character.id}>
          <Link
            href={`/character/${character.id}`}
            className="group block overflow-hidden rounded-lg border border-line bg-panel transition-colors hover:border-portal"
          >
            <Image
              src={character.image}
              alt={character.name}
              width={300}
              height={300}
              sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw"
              className="aspect-square w-full object-cover"
            />
            <div className="space-y-1 p-3">
              <h2 className="truncate font-semibold group-hover:text-portal">{character.name}</h2>
              <StatusBadge status={character.status} species={character.species} />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
