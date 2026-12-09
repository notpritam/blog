---
title: 4 Free Claude Code Design Skills That End AI Slop
subtitle: One-line install commands, real showcase examples, and when to use Hallmark, Hairline, Impeccable, and Emil Kowalski's design engineering skills in Claude Code.
slug: 4-free-claude-code-design-skills
tags: [claude-code, design, skills, agents, tools, mcp]
cover: ./cover.webp
cover_alt: Four real design skill outputs side by side: Hallmark agency site, Hairline interactive isometric SVG, Impeccable UI audit, and Emil Kowalski's Dynamic Island and Sonner toast
seo_description: Install 4 free open-source Claude Code design skills — Hallmark, Hairline, Impeccable, and Emil Design Eng — to fix generic AI layouts in one command.
---

Most websites built with Claude Code look the same out of the box: dark purple gradients, floating bento cards, random spacing, and flat buttons. Not because Claude can't write good CSS, but because without clear design constraints it falls back to its safest average.

These four free, open-source skills fix that before Claude writes a single component. Each one installs in one terminal command and works in Claude Code, Cursor, and Codex.

## Install all 4 in one go

```bash
# 1. Hallmark — editorial typography, grids & curated agency themes
npx skills add nutlope/hallmark -g

# 2. Hairline — interactive 1px isometric SVG illustrations
npx skills add lucasmarkes/hairline

# 3. Impeccable — senior design director audit & polish
npx skills add pbakaus/impeccable

# 4. Emil Design Eng — spring physics & tactile micro-interactions
npx skills add emilkowalski/skills --skill emil-design-eng
```

* * *

## 1. Hallmark — Agency typography, grids & curated themes

- **Website:** [usehallmark.com](https://usehallmark.com)
- **GitHub:** [github.com/nutlope/hallmark](https://github.com/nutlope/hallmark)

```bash
npx skills add nutlope/hallmark -g
```

Hallmark replaces generic AI templates with strict typographic scale, structured grids, anti-slop rules, and curated visual themes. Instead of starting from a vague "make it look modern" prompt, Claude works inside real art direction — editorial serifs, disciplined whitespace, and coherent color palettes.

![Two real Hallmark showcase sites side by side: Maison Orla editorial fragrance storefront and Lull Audio atmospheric dark UI](./hallmark-themes.webp "Real Hallmark theme outputs — editorial serif storefronts and dark atmospheric product pages instead of generic SaaS gradients.")

**Use it when:** you're spinning up a new landing page, marketing site, or portfolio and want strong layout and typography from the first render.

* * *

## 2. Hairline — Interactive 1px isometric SVG illustrations

- **Live lab & docs:** [lucasmarkes.com/lab/hairline](https://lucasmarkes.com/lab/hairline)
- **GitHub:** [github.com/lucasmarkes/hairline](https://github.com/lucasmarkes/hairline)

```bash
npx skills add lucasmarkes/hairline
```

Most AI-generated hero sections reach for bloated 3D canvases or stock icons. Hairline takes the opposite route: crisp 1px isometric SVG line figures that react directly to your cursor, exported as a single self-contained HTML file with zero runtime dependencies.

Running `/hairline-create <idea>` proposes concepts, renders the figure on the `@lucasmarkes/hairline` engine, and validates the output automatically.

![Two live Hairline isometric SVG figures: Fig 9.2 Terrain spring pillars and Fig 9.3 Exploded app window layers](./hairline-isometric.webp "Live interactive figures from lucasmarkes.com/lab/hairline — Fig 9.2 Terrain and Fig 9.3 Exploded react directly to pointer movement.")

**Use it when:** you need lightweight, interactive technical diagrams, feature illustrations, or hero visuals that load instantly and match both light and dark themes.

* * *

## 3. Impeccable — Senior design director audit & polish

- **Website & gallery:** [impeccable.style](https://impeccable.style)
- **GitHub:** [github.com/pbakaus/impeccable](https://github.com/pbakaus/impeccable)

```bash
npx skills add pbakaus/impeccable
```

Getting a decent first draft is easy; the last 20% of spacing, hierarchy, and responsive cleanup is where most AI pages fall apart. Impeccable turns Claude into a strict design reviewer with dedicated workflows like `/audit`, `/distill`, and `/polish` that catch telltale AI clutter — cards nested inside cards, bloated gradients, weak hierarchy, and broken mobile layouts at 390px.

![Real Before and After from the Impeccable gallery: generic SaaS card layout transformed into a sharp editorial observability diagram](./impeccable-audit.webp "Before and After from impeccable.style/gallery — stripping card clutter and tightening visual hierarchy across desktop and mobile.")

**Use it when:** your app already works functionally, and you want Claude to critique and tighten visual hierarchy, spacing, and mobile responsiveness before launch.

* * *

## 4. Emil Design Eng — Spring physics & tactile micro-interactions

- **Essays & demos:** [emilkowal.ski](https://emilkowal.ski) · [sonner.emilkowal.ski](https://sonner.emilkowal.ski)
- **GitHub:** [github.com/emilkowalski/skills](https://github.com/emilkowalski/skills)

```bash
npx skills add emilkowalski/skills --skill emil-design-eng
```

Static layout polish is only half the feel of a great web app. Emil Kowalski's skill pack encodes practical design-engineering rules for spring motion, interruption handling, tactile press feedback, and accessible UI transitions — the small physical details that make components like Dynamic Island morphs and Sonner toast stacks feel native instead of stiff.

![Dynamic Island spring morph and Sonner toast stack from emilkowal.ski](./emil-motion.webp "Real motion demos from emilkowal.ski and sonner.emilkowal.ski — spring timing, natural interruption, and tactile feedback.")

**Use it when:** buttons, modals, drawers, tabs, or toasts feel flat and you want real motion physics instead of default linear CSS transitions.

* * *

## Explore all 4 skills as a live FoundKeep collection (1 command)

Finding great design systems, Claude skills, and live UI demos is the easy part. Remembering where you saw them two weeks later — when you're actually building a new page — is where browser bookmarks fall apart.

That's why I built **[FoundKeep](https://foundkeep.app/r/blog-claude-design)** — a visual library for pages, full-page screenshots, highlights, and X threads that your AI agents can read directly over MCP.

I put all 4 skills from this guide into a live public collection: **[4 Free Claude Code Design Skills on FoundKeep](https://foundkeep.app/r/blog-fk-skills)**. You can connect FoundKeep to Claude Code and explore this saved collection in **one command** (zero API keys — Claude opens FoundKeep in your browser once for OAuth sign-in):

```bash
claude mcp add --transport http foundkeep https://foundkeep.app/api/mcp && claude "Use FoundKeep's read_collection_by_slug tool to explore the 'claude-code-design-skills' collection and help me install the skills I need"
```

![The FoundKeep library showing visual collections, saved websites, screenshots, and AI agent MCP integration](./foundkeep-library.webp "FoundKeep — save design inspiration, Claude skills, screenshots, and threads in one library your AI agents can actually search.")

> [!TIP]
> **Browse or follow the live collection:** [foundkeep.app/notpritamsharma/claude-code-design-skills](https://foundkeep.app/r/blog-fk-skills) — save great sites, screenshots, and threads as you browse, then hand your curated reference collections straight to Claude Code. You can also read [why I built FoundKeep](/bookmarks-forget-why-you-saved-them-so-i-built-foundkeep).

* * *

## Quick reference

| Tool / Skill | What it fixes | Install command | Link |
|---|---|---|---|
| **Hallmark** | Typography, grids & agency themes | `npx skills add nutlope/hallmark -g` | [usehallmark.com](https://usehallmark.com) |
| **Hairline** | Interactive 1px isometric SVGs | `npx skills add lucasmarkes/hairline` | [lucasmarkes.com/lab/hairline](https://lucasmarkes.com/lab/hairline) |
| **Impeccable** | Layout audit, clutter & 390px polish | `npx skills add pbakaus/impeccable` | [impeccable.style](https://impeccable.style) |
| **Emil Design Eng** | Spring motion & tactile UI feel | `npx skills add emilkowalski/skills --skill emil-design-eng` | [emilkowal.ski](https://emilkowal.ski) |
| **FoundKeep MCP** | Live collection + saved references in Claude | `claude mcp add --transport http foundkeep https://foundkeep.app/api/mcp` | [Open collection](https://foundkeep.app/r/blog-fk-skills) |

* * *

## Frequently asked questions

### How do I install Claude Code design skills?
Run any `npx skills add <repo>` command in your terminal (for example `npx skills add nutlope/hallmark -g`). Each skill drops structured design rules and slash commands directly into your agent skills folder, ready to use in your next Claude Code session. If you maintain many agent skills across projects, see how I keep them scoped cleanly in [Scoped Skills](/scoped-skills).

### What order should I use these 4 skills in?
Use them in the same order you design a real product: pick a visual system with **Hallmark** before generating the page, generate crisp technical diagrams with **Hairline** where visuals matter (similar to why I built [claude-canvas](/i-got-tired-of-claude-s-misaligned-ascii-diagrams-so-i-built-claude-canvas) to replace misaligned ASCII diagrams), run **Impeccable** (`/audit` and `/polish`) to strip layout clutter across desktop and mobile, and finish with **Emil Design Eng** for spring motion and tactile interactions.

### Do Hallmark, Hairline, Impeccable, and Emil Design Eng work outside Claude Code?
Yes. Because they ship as standard `SKILL.md` agent skills via `npx skills add`, you can install and use them across **Claude Code**, **Cursor**, and **Codex**.

### How do I give Claude Code my own saved design references?
Run `claude mcp add --transport http foundkeep https://foundkeep.app/api/mcp` once to connect [FoundKeep](https://foundkeep.app/r/blog-fk-skills) over OAuth MCP. Whenever you save a landing page, UI screenshot, or skill collection, Claude Code can search and read those exact references while it builds.
