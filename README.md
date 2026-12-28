# waisimon.com

Minimal, text-first personal website for **Simon (`waisimon`)**, built for both humans and AI agents.

## Features

- **Zero-JS Static HTML** via [Astro](https://astro.build) deployed on Cloudflare Pages
- **Single Source of Truth** (`src/data/profile.ts`) driving both semantic HTML pages and machine-readable endpoints
- **Auto-generated `/llms.txt` & `/llms-full.txt`** at build time for AI crawlers and agents
- **Markdown Notes + RSS** (`/notes`, `/rss.xml`) for sustainable Git-based publishing

## Development

```bash
bun install
bun run dev      # local dev server
bun run check    # Astro + TypeScript check
bun run build    # static output in dist/
```

## License

MIT
