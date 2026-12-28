import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FOCUS_AREAS, MANIFESTO, SITE } from '../data/profile';

export const GET: APIRoute = async () => {
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## Quick Summary',
    `- Handle: ${SITE.handle}`,
    `- Location: ${SITE.location}`,
    `- Focus Areas: ${FOCUS_AREAS.map((f) => f.name).join(' | ')}`,
    `- Core Stack: Go, TypeScript, React, Astro, Capacitor (iOS/Android), Cloudflare (Workers, D1, R2, Tunnel), MCP, Local-First Multi-Agent Systems.`,
    `- Looking for: Like-minded collaborators (UI/UX & interaction designers, indie growth/community partners, AI/systems builders, domain experts with real problems).`,
    `- Contact: ${SITE.email} | X: ${SITE.xUrl} (${SITE.xHandle}) | GitHub: ${SITE.githubUrl}`,
    '',
    '## Core Pages',
    `- [Home / Personal Manifesto](${SITE.url}/): Five core questions — who I am, what I focus on, my vision, what I am looking for, and what I can offer.`,
    `- [Focus & Stack](${SITE.url}/projects): Technical directions and preferred stack.`,
    `- [Now](${SITE.url}/now): Current priorities and topics being explored.`,
    `- [Notes](${SITE.url}/notes): Engineering & architecture field notes.`,
    `- [Full LLM Context](${SITE.url}/llms-full.txt): Complete single-file text version of this site.`,
    `- [RSS Feed](${SITE.url}/rss.xml): Subscribe to new notes.`,
    '',
    '## Collaboration Intent',
    '### Looking For (Buying)',
    ...MANIFESTO.buying.map((b) => `- ${b.role}: ${b.detail}`),
    '',
    '### Can Offer (Selling)',
    ...MANIFESTO.selling.map((s) => `- ${s.title}: ${s.detail}`),
    '',
    '## Recent Notes',
    ...notes.map(
      (n) =>
        `- [${n.data.title}](${SITE.url}/notes/${n.id}) (${n.data.pubDate.toISOString().slice(0, 10)}): ${n.data.description}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
