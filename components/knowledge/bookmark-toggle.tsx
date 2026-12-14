"use client";

import { actions, useLearner } from "@/lib/store/store";

/** Compact save control for cards. Sits outside the card link (no nested interactive elements). */
export function BookmarkToggle({ slug, title }: { slug: string; title: string }) {
  const saved = useLearner((s) => Boolean(s.bookmarks[slug]));
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
      title={saved ? "Saved" : "Save"}
      onClick={() => actions.toggleBookmark(slug)}
      className="btn btn-ghost btn-icon btn-sm"
    >
      <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden>
        <path d="M1 1h10v12L6 9.5 1 13z" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
