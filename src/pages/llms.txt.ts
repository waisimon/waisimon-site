import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { MANIFESTO, PROJECTS, SITE } from '../data/profile';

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
    `- Focus: Local-First Personal Agent OS, multi-agent systems, high-leverage indie apps & games.`,
    `- Looking for: Like-minded collaborators (UI/UX & game designers, indie growth/community partners, AI/systems builders, domain experts with real problems).`,
    `- Contact: ${SITE.email} | X: ${SITE.xUrl} | GitHub: ${SITE.githubUrl}`,
    '',
    '## Core Pages',
    `- [Home / Personal Manifesto](${SITE.url}/): Five core questions — who I am, what I am building, my vision, what I am looking for, and what I can offer.`,
    `- [Projects](${SITE.url}/projects): Selected flagship projects (${PROJECTS.map((p) => p.name).join(', ')}).`,
    `- [Now](${SITE.url}/now): Current focus and 99-point priorities.`,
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
