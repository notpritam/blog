import Link from 'next/link';
import { CopyCommand } from './copy-command';

const FOUNDKEEP_URL = 'https://foundkeep.app/r/blog-fk-promo';
const FOUNDKEEP_COLLECTION_URL = 'https://foundkeep.app/r/blog-fk-skills';
const FOUNDKEEP_STORY_SLUG = 'bookmarks-forget-why-you-saved-them-so-i-built-foundkeep';
const FOUNDKEEP_MCP_CMD = 'claude mcp add --transport http foundkeep https://foundkeep.app/api/mcp';

export function FoundKeepPromo({
  slug,
  variant = 'banner',
}: {
  slug: string;
  variant?: 'rail' | 'banner';
}) {
  if (slug === FOUNDKEEP_STORY_SLUG) return null;

  if (variant === 'rail') {
    return (
      <aside
        aria-label="FoundKeep"
        className="mt-8 border border-dashed border-line bg-bg-muted p-4"
      >
        <p className="eyebrow">Built by Pritam</p>
        <p className="h-display mt-2 text-[17px] font-semibold">FoundKeep</p>
        <p className="mt-2 text-[13px] leading-[20px] text-text-soft">
          Save design references, skills, screenshots, and X threads with their source attached — and connect them to Claude Code in one command.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={FOUNDKEEP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent !text-[var(--accent-ink)] w-full justify-center"
          >
            Try FoundKeep →
          </a>
          <a
            href={FOUNDKEEP_COLLECTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="link-hover text-center font-mono text-[11px] uppercase tracking-[0.3px] text-meta"
          >
            Live skills collection
          </a>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="FoundKeep"
      className="mt-14 border border-dashed border-line bg-bg-muted p-6 sm:p-7"
    >
      <p className="eyebrow">Save references like these · Built by Pritam</p>
      <h2 className="h-display mt-2 text-[24px] font-semibold leading-[1.25]">
        FoundKeep — a visual library your AI agents can actually read
      </h2>
      <p className="mt-3 max-w-[620px] text-[15px] leading-[25px] text-text-soft">
        Every time you find a great design system, Claude skill, screenshot, or X thread, browser bookmarks lose the context. FoundKeep keeps the full page, screenshot, highlight, and source together — readable directly inside Claude Code over OAuth MCP (no API keys).
      </p>
      <CopyCommand command={FOUNDKEEP_MCP_CMD} />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={FOUNDKEEP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-accent !text-[var(--accent-ink)]"
        >
          Try FoundKeep free →
        </a>
        <a
          href={FOUNDKEEP_COLLECTION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="link-hover inline-flex h-10 items-center border border-dashed border-line px-4 text-[13px] font-medium"
        >
          Open live skills collection
        </a>
        <Link
          href={`/${FOUNDKEEP_STORY_SLUG}`}
          className="link-hover inline-flex h-10 items-center px-2 font-mono text-[12px] uppercase tracking-[0.3px] text-meta"
        >
          Why I built it
        </Link>
      </div>
    </aside>
  );
}
