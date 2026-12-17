import type { ReactNode } from "react";
import type { SkillGroup } from "@/lib/types";

interface SkillsPanelProps {
  groups: SkillGroup[];
}

const LEVELS = [1, 2, 3, 4, 5] as const;

/** Skills grouped by category; each skill shows a 5-pip pixel level meter. */
export function SkillsPanel({ groups }: SkillsPanelProps): ReactNode {
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <section key={group.group}>
          <h3 className="font-pixel text-[10px] text-plum/70">{group.group}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((skill) => (
              <li
                key={skill.name}
                className="flex items-center gap-2 border-[3px] border-plum bg-cream px-2.5 py-1.5 shadow-pixel-sm"
              >
                <span className="text-sm font-bold">{skill.name}</span>
                <span className="flex gap-0.5" role="img" aria-label={`Level ${skill.level} of 5`}>
                  {LEVELS.map((pip) => (
                    <span
                      key={pip}
                      aria-hidden="true"
                      className={`h-2 w-2 border border-plum ${
                        pip <= skill.level ? "bg-pink" : "bg-cloud"
                      }`}
                    />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
