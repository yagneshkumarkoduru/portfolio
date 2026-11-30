import { useEffect } from "react";
import { profile } from "../data/content";

export const SITE_TITLE = `${profile.name} — Embedded systems & neuromorphic hardware research`;

/** Sets the tab title for a route. Pass nothing for the home title. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${profile.name}` : SITE_TITLE;
  }, [title]);
}
