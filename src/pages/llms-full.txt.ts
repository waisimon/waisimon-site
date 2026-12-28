import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FOCUS_AREAS, MANIFESTO, NOW_DATA, SITE } from '../data/profile';

export const GET: APIRoute = async () => {
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const sections: string[] = [
    `# ${SITE.name} — Full Context`,
    `URL: ${SITE.url}`,
    `Updated: ${SITE.updatedAt}`,
    `Contact: ${SITE.email} | ${SITE.xUrl} (${SITE.xHandle}) | ${SITE.githubUrl}`,
    '',
    '---',
    '',
    '## 1. 我是誰 (Who I Am)',
    ...MANIFESTO.whoIAm,
    '',
    '## 2. 我在做什麼 (What I Focus On)',
    ...MANIFESTO.whatImBuilding.map((item) => `- **${item.title}**: ${item.desc}`),
    '',
    '## 3. 我的願景 (Vision)',
    ...MANIFESTO.vision,
    '',
    '## 4. 我願意買什麼 (Looking For / Collaborators)',
    ...MANIFESTO.buying.map((item) => `- **${item.role}**: ${item.detail}`),
    '',
    '## 5. 我願意賣什麼 (What I Offer)',
    ...MANIFESTO.selling.map((item) => `- **${item.title}**: ${item.detail}`),
    '',
    '---',
    '',
    '## Focus Areas & Stack',
    ...FOCUS_AREAS.flatMap((p) => [
      `### ${p.name} (${p.status})`,
      p.tagline,
      p.summary,
      `Stack: ${p.stack.join(', ')}`,
      ...p.highlights.map((h) => `- ${h}`),
      '',
    ]),
    '---',
    '',
    `## Now (${NOW_DATA.period})`,
    '### Focus',
    ...NOW_DATA.focus.map((f) => `- ${f}`),
    '',
    '### Exploring',
    ...NOW_DATA.exploring.map((e) => `- ${e}`),
    '',
    '---',
    '',
    '## Notes',
    ...notes.flatMap((n) => [
      `### ${n.data.title} (${n.data.pubDate.toISOString().slice(0, 10)})`,
      `URL: ${SITE.url}/notes/${n.id}`,
      '',
      n.body ?? n.data.description,
      '',
      '---',
      '',
    ]),
  ];

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
