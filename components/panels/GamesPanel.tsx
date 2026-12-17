import type { ReactNode } from "react";
import type { Game, GameTier } from "@/lib/types";

interface GamesPanelProps {
  games: Game[];
}

/** Badge background per rank tier. Kept as inline styles so Tailwind can see them. */
const TIER_COLORS: Record<GameTier, string> = {
  bronze: "#d9a17c",
  silver: "#d7dbe2",
  gold: "#ffd97d",
  platinum: "#9be0c0",
  diamond: "#8ecae6",
  master: "#c9b6f2",
  unranked: "#e6dff0",
};

/** Rows of game + rank badge. Ranks are edited by hand in `data/content.ts`. */
export function GamesPanel({ games }: GamesPanelProps): ReactNode {
  return (
    <ul className="space-y-3">
      {games.map((game) => (
        <li
          key={game.name}
          className="flex items-center gap-3 border-4 border-plum bg-cream p-3 shadow-pixel-sm"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center border-[3px] border-plum bg-cloud text-xl"
          >
            {game.icon}
          </span>
          <div className="min-w-0">
            <p className="truncate text-base font-extrabold">{game.name}</p>
            {game.note ? <p className="text-sm text-plum/70">{game.note}</p> : null}
          </div>
          <span
            className="ml-auto shrink-0 border-[3px] border-plum px-2 py-1.5 font-pixel text-[9px] leading-none whitespace-nowrap"
            style={{ backgroundColor: TIER_COLORS[game.tier] }}
          >
            {game.rank}
          </span>
        </li>
      ))}
    </ul>
  );
}
