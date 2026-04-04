import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pagesDir = path.join(__dirname, '..', 'src', 'pages');

const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.html'));

const missingTitle = [];
const missingH1 = [];

for (const file of files) {
  const content = fs.readFileSync(path.join(pagesDir, file), 'utf-8');

  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  if (titleMatch) {
    const title = titleMatch[1];
    if (!/PDF/i.test(title)) {
      missingTitle.push(`${file}: ${title.trim()}`);
    }
  }

  const h1Match = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1Match) {
    const h1 = h1Match[1];
    if (!/PDF/i.test(h1)) {
      missingH1.push(`${file}: ${h1.trim()}`);
    }
  }
}

console.log('Missing PDF in <title>:');
console.log(missingTitle.join('\n'));
console.log(`\nTotal Missing <title>: ${missingTitle.length}`);

console.log('\nMissing PDF in <h1>:');
console.log(missingH1.join('\n'));
console.log(`\nTotal Missing <h1>: ${missingH1.length}`);
