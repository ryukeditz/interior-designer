import fs from 'fs';
import path from 'path';

const projects = {
  'linea-hotel': [
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20main%20hero%20wide%20angle%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20secondary%20intimate%20angle%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20material%20closeup%20texture%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20stone%20or%20timber%20joint%20detail%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20spatial%20context%20connecting%20rooms%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20soft%20diffused%20lighting%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20shadow%20play%20threshold%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20bespoke%20furniture%20detail%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20cinematic%20depth%20of%20field%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=luxury%20boutique%20hotel%20lobby%20alabaster%20plaster%20atmospheric%20moody%20corner%20cinematic%20photorealistic%208k'
  ],
  'atlas-workspace': [
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20main%20hero%20wide%20angle%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20secondary%20intimate%20angle%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20material%20closeup%20texture%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20stone%20or%20timber%20joint%20detail%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20spatial%20context%20connecting%20rooms%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20soft%20diffused%20lighting%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20shadow%20play%20threshold%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20bespoke%20furniture%20detail%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20cinematic%20depth%20of%20field%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=modern%20dubai%20workspace%20interior%20lush%20planting%20atmospheric%20moody%20corner%20cinematic%20photorealistic%208k'
  ],
  'fjord-gallery-residence': [
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20main%20hero%20wide%20angle%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20secondary%20intimate%20angle%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20material%20closeup%20texture%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20stone%20or%20timber%20joint%20detail%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20spatial%20context%20connecting%20rooms%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20soft%20diffused%20lighting%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20shadow%20play%20threshold%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20bespoke%20furniture%20detail%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20cinematic%20depth%20of%20field%20cinematic%20photorealistic%208k',
    'https://image.pollinations.ai/prompt=oslo%20gallery%20residence%20interior%20microcement%20wool%20atmospheric%20moody%20corner%20cinematic%20photorealistic%208k'
  ]
};

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status} ${res.statusText}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
}

(async () => {
  for (const [slug, urls] of Object.entries(projects)) {
    let i = 1;
    for (const url of urls) {
      const dest = path.join('public', 'images', 'projects', slug, `image-${i}.jpg`);
      console.log('downloading', slug, i);
      await download(url, dest);
      i += 1;
    }
  }
  console.log('done');
})();
