import Link from 'next/link';
import { ArrowRight } from '@/components/site/brand';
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
        className="panel mt-8 p-4"
      >
        <p className="eyebrow">Built by Pritam</p>
        <p className="h-display mt-2 text-[17px] font-semibold tracking-[-0.02em]">FoundKeep</p>
        <p className="mt-2 text-[13px] leading-[20px] text-text-soft">
          Save design references, skills, screenshots, and X threads with their source attached — and connect them to Claude Code in one command.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={FOUNDKEEP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tb tb--brand w-full"
          >
            Try FoundKeep <ArrowRight size={13} className="tb__arrow" />
          </a>
          <a
            href={FOUNDKEEP_COLLECTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tb tb--sm tb--ghost w-full"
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
      className="panel mt-14 p-6 sm:p-8"
    >
      <p className="eyebrow eyebrow--accent">Save references like these · Built by Pritam</p>
      <h2 className="h-display mt-2.5 text-[24px] font-medium leading-[1.2] sm:text-[27px]">
        FoundKeep — a visual library your AI agents can <em>actually read</em>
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
          className="tb tb--brand"
        >
          Try FoundKeep free <ArrowRight size={13} className="tb__arrow" />
        </a>
        <a
          href={FOUNDKEEP_COLLECTION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="tb tb--tertiary"
        >
          Open live skills collection
        </a>
        <Link
          href={`/${FOUNDKEEP_STORY_SLUG}`}
          className="tb tb--ghost"
        >
          Why I built it
        </Link>
      </div>
    </aside>
  );
}
