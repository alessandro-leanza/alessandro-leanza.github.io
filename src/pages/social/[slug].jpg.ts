import sharp from 'sharp';
import type { APIRoute } from 'astro';
import { projects } from '../../data/projects';

export function getStaticPaths() {
  return projects.map(project => ({
    params: { slug: project.href.split('/')[2] },
    props: { project },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { title, image, status } = props.project;
  const lines: string[] = [];
  for (const word of title.split(' ')) {
    const last = lines.at(-1);
    if (!last || last.length + word.length >= 17) lines.push(word);
    else lines[lines.length - 1] += ' ' + word;
  }
  const label = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#153b42"/>
    <g font-family="sans-serif" fill="#faf9f4">
      <text x="58" y="90" font-size="26">Alessandro Leanza</text>
      <text x="58" y="195" font-size="23" fill="#9de2d8">${status.toUpperCase()}</text>
      ${lines.map((line, i) => `<text x="55" y="${275 + i * 63}" font-size="47" font-weight="bold">${line.replaceAll('&', '&amp;')}</text>`).join('')}
      <text x="58" y="565" font-size="24" fill="#9de2d8">AI &amp; Robotics · IDSIA</text>
    </g>
  </svg>`);
  const figure = await sharp('public' + image).resize(586, 450, { fit: 'contain', background: 'white' }).flatten({ background: 'white' }).png().toBuffer();
  const data = await sharp(label).composite([{input: figure, left: 560, top: 90}]).jpeg({quality: 90}).toBuffer();
  return new Response(new Uint8Array(data), { headers: { 'Content-Type': 'image/jpeg' } });
};
