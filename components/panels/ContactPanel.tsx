import type { ReactNode } from "react";
import type { ContactLink } from "@/lib/types";
import { pixelButtonClass } from "@/components/ui/PixelButton";

interface ContactPanelProps {
  links: ContactLink[];
}

/**
 * Big pixel buttons for each contact link. `mailto:` links open the mail app;
 * `https://` links open in a new tab.
 */
export function ContactPanel({ links }: ContactPanelProps): ReactNode {
  return (
    <ul className="space-y-3">
      {links.map((link) => {
        const isExternal = link.href.startsWith("http");
        return (
          <li key={link.label}>
            <a
              href={link.href}
              {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
              className={pixelButtonClass("secondary", "w-full justify-start px-4 py-4 text-left")}
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {link.icon}
              </span>
              <span className="flex flex-col items-start gap-1.5">
                <span className="text-[11px] leading-none">{link.label}</span>
                <span className="font-body text-sm leading-none font-semibold text-plum/70">
                  {link.hint}
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
