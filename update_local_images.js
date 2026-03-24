import fs from 'fs';
import path from 'path';

let content = fs.readFileSync('src/content.js', 'utf8');

const getImagesInDir = (dirName) => {
  const fullPath = path.join('public', 'images', 'projects', dirName);
  try {
    const files = fs.readdirSync(fullPath);
    // Sort naturally
    return files.filter(f => f.endsWith('.png') || f.endsWith('.jpg')).sort((a,b) => a.localeCompare(b, undefined, {numeric: true})).map(f => `/images/projects/${dirName}/${f}`);
  } catch (e) {
    return [];
  }
};

const villa1Img = getImagesInDir('villa 1');
const villa2Img = getImagesInDir('villa 2');
const villa3Img = getImagesInDir('villa 3');

// We have 6 projects in content.js. Let's find each and replace the 'images' array.
const projectSlugs = ['villa-solis', 'harbour-atelier', 'casa-vetra'];
const replacementImages = [villa1Img, villa2Img, villa3Img];

projectSlugs.forEach((slug, idx) => {
  const images = replacementImages[idx];
  if(images.length === 0) return;
  
  const regex = new RegExp(`(slug:\\s*["']${slug}["'][\\s\\S]*?images:\\s*\\[)(.*?)(\\])`, 'i');
  
  const imgStr = images.map(i => `\n      "${i}"`).join(',') + '\n    ';
  content = content.replace(regex, `$1${imgStr}$3`);
});

fs.writeFileSync('src/content.js', content);
console.log('Updated content.js with local images for first 3 projects.');
