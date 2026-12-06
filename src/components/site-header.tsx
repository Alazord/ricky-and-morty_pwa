"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/characters", label: "Characters", match: "/character" },
  { href: "/episodes", label: "Episodes", match: "/episode" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3" aria-label="Main">
        <Link href="/characters" className="flex items-center gap-2 font-semibold">
          <Image src="/logo.svg" alt="" width={36} height={36} priority />
          <span className="hidden sm:inline">Rick and Morty Explorer</span>
        </Link>
        <ul className="flex gap-1">
          {links.map(({ href, label, match }) => {
            const active = pathname.startsWith(match);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active ? "bg-portal text-ink" : "text-muted hover:bg-panel hover:text-gray-100"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
