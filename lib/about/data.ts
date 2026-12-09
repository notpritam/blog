export interface WorkHighlight {
  title: string;
  summary: string;
  tag: string;
  href?: string;
  linkLabel?: string;
}

export interface CareerEntry {
  org: string;
  role: string;
  period: string;
  summary: string;
  href?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FlagshipProject {
  name: string;
  status: string;
  tagline: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
}

export interface OpenSourceItem {
  name: string;
  kind: string;
  summary: string;
  href: string;
  postHref?: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export const PUBLIC_EMAIL = 'hey@notpritam.in';

export const OFFICE_HIGHLIGHTS: WorkHighlight[] = [
  {
    title: 'Core chat experience',
    tag: 'Web product',
    summary:
      'Own the main chat surface across v1 through v3 with the core frontend team — rebuilt and shipped the core chat architecture to production without functional regressions.',
  },
  {
    title: 'Emergent mobile',
    tag: 'React Native · Expo',
    summary:
      'Sole developer who ported the web platform to React Native and Expo, bringing the end-to-end Emergent experience to iOS and Android.',
  },
  {
    title: 'Performance & light theme',
    tag: 'Frontend foundations',
    summary:
      'Cut initial load times from around 7 seconds to under 1 second and shipped the product-wide light theme across core flows.',
  },
  {
    title: 'Visual Edit Mode',
    tag: 'Direct manipulation',
    summary:
      'Built a hands-on visual editor so people can tweak generated interfaces directly without burning AI credits on layout and copy changes.',
  },
  {
    title: 'No-code landing page editor',
    tag: 'Internal tooling',
    summary:
      'Built a JSON-to-static-HTML editor that turned multi-week marketing page cycles into minutes and serves pages statically.',
    href: '/how-we-built-a-no-code-landing-page-editor-that-ships-static-pages-in-minutes',
    linkLabel: 'Read the write-up',
  },
  {
    title: 'AI PR review & design system',
    tag: 'Team velocity',
    summary:
      'Built an automated PR review feedback loop and design-system workflows so designers can ship UI fixes directly with minimal engineering handoff.',
  },
];

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    org: 'Emergent',
    role: 'Founding Software Engineer',
    period: 'Mar 2025 – Present',
    summary: 'Frontend, chat architecture, mobile app, visual editing, and internal shipping tools in Bengaluru.',
    href: 'https://emergent.sh',
  },
  {
    org: 'Studio & Agency Work',
    role: 'Co-founder & Full-Stack Engineer',
    period: 'Prior',
    summary: 'Built and shipped React, Flutter, and full-stack web products end to end across client and startup engagements.',
  },
  {
    org: 'Scaler',
    role: 'Software Engineer',
    period: 'Prior',
    summary: 'Worked on product engineering for the Scaler AI companion experience.',
  },
  {
    org: 'BITS Pilani',
    role: 'BSc Computer Science (Online)',
    period: 'Ongoing',
    summary: 'Undergraduate computer science degree alongside full-time engineering.',
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    name: 'Bug Dossier',
    status: 'Private beta',
    tagline: 'Record the tab once; humans and coding agents get the same evidence.',
    summary:
      'A Chrome MV3 recorder and team workspace that captures video, DOM replay, console logs, network requests with bodies, and storage on one timeline — readable by coding agents over MCP.',
    stack: ['Go', 'React', 'Chrome MV3', 'MCP'],
    links: [
      { label: 'bugdossier.com', href: 'https://bugdossier.com', external: true },
      {
        label: 'Chrome extension',
        href: 'https://chromewebstore.google.com/detail/bug-dossier/nljfaocpdpoijkinipdijgdemefflnoe',
        external: true,
      },
      { label: 'Write-up', href: '/stop-asking-people-to-reproduce-the-bug' },
    ],
  },
  {
    name: 'FoundKeep',
    status: 'Active',
    tagline: 'Bookmarks forget why you saved them.',
    summary:
      'A personal library for pages, highlights, design references, and collections across browser extension, web, mobile, and an MCP server so coding agents can search what you saved.',
    stack: ['TypeScript', 'React', 'Expo', 'Chrome MV3', 'MCP'],
    links: [
      { label: 'foundkeep.app', href: 'https://foundkeep.app', external: true },
      { label: 'Write-up', href: '/bookmarks-forget-why-you-saved-them-so-i-built-foundkeep' },
    ],
  },
  {
    name: 'Zeus UI',
    status: 'Live library',
    tagline: 'Reusable React components, Studio, and typed icon library.',
    summary:
      'An interactive React and Tailwind component library with live previews, a visual studio, typed React and Flutter icons (zeus-icons), and MCP access for agents.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'MCP'],
    links: [
      { label: 'myzeusui.com', href: 'https://myzeusui.com', external: true },
      { label: 'zeus-icons', href: 'https://github.com/notpritam/zeus-icons', external: true },
    ],
  },
  {
    name: 'HQ',
    status: 'Active',
    tagline: 'Your tech team, without hiring one.',
    summary:
      'A product delivery studio and operations platform built for shipping working prototypes, live review hubs, and production web and mobile software quickly.',
    stack: ['Next.js', 'TypeScript', 'SQLite', 'Cloudflare'],
    links: [{ label: 'runswithhq.com', href: 'https://runswithhq.com', external: true }],
  },
];

export const OPEN_SOURCE_PROJECTS: OpenSourceItem[] = [
  {
    name: 'Guided Review',
    kind: 'BB Plugin',
    summary: 'Turns a GitHub pull request into a chaptered walkthrough with side-by-side diffs and private review notes.',
    href: 'https://github.com/notpritam/bb-plugin-guided-review',
    postHref: '/a-pull-request-is-a-diff-sorted-by-filename',
  },
  {
    name: 'Scoped Skills',
    kind: 'BB Plugin',
    summary: 'Scopes agent skills by agent, model glob, and project so every thread receives only what it can actually use.',
    href: 'https://github.com/notpritam/bb-plugin-scoped-skills',
    postHref: '/scoped-skills',
  },
  {
    name: 'Local Voice',
    kind: 'BB Plugin',
    summary: 'On-device Hindi, Hinglish, and English dictation for BB powered by Qwen3-ASR and Gemma 4.',
    href: 'https://github.com/notpritam/bb-plugin-local-voice',
  },
  {
    name: 'Waiting on You',
    kind: 'BB Plugin',
    summary: 'Compact checklist above the composer for links, approvals, and choices that agents are waiting on.',
    href: 'https://github.com/notpritam/bb-plugin-waiting',
  },
  {
    name: 'Limpet',
    kind: 'Shell · macOS',
    summary: 'Run a Mac off an external SSD with automatic local failover and conflict-safe merge-back in ~300 lines of bash.',
    href: 'https://github.com/notpritam/limpet',
    postHref: '/i-run-my-whole-mac-off-an-external-ssd-and-300-lines-of-bash-keep-it-from-breaking-when-i-unplug-it',
  },
  {
    name: 'claude-canvas',
    kind: 'Agent skill',
    summary: 'Generates interactive React Flow diagrams from Claude Code instead of misaligned ASCII art.',
    href: 'https://github.com/notpritam/claude-canvas',
    postHref: '/i-got-tired-of-claude-s-misaligned-ascii-diagrams-so-i-built-claude-canvas',
  },
  {
    name: 'daylog',
    kind: 'Python',
    summary: 'Mirrors Claude Code sessions into an Obsidian vault with daily notes, rollups, and multi-axis auto-tagging.',
    href: 'https://github.com/notpritam/daylog',
  },
  {
    name: 'myCodeJudge',
    kind: 'TypeScript · Docker',
    summary: 'Sandboxed multi-language online coding judge with isolated container execution.',
    href: 'https://github.com/notpritam/myCodeJudge',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  { label: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Motion'] },
  { label: 'Mobile & Desktop', items: ['React Native', 'Expo', 'Electron', 'Flutter'] },
  { label: 'Backend & Data', items: ['Node.js', 'Hono', 'Go', 'Python', 'PostgreSQL', 'SQLite'] },
  { label: 'AI & Agents', items: ['Claude SDK', 'MCP', 'Agent Workflows', 'BB Plugins'] },
  { label: 'Infra & QA', items: ['Docker', 'Cloudflare', 'Vercel', 'Playwright', 'Linux'] },
];
