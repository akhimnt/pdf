import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pagesDir = path.join(__dirname, '..', 'src', 'pages');

const geoBlock = `
        <!-- GEO / Pro Tip Section -->
        <div class="mb-6 bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-xl p-4 flex items-start gap-4">
          <div class="flex-shrink-0 mt-1 bg-indigo-500/20 p-2 rounded-lg">
            <i data-lucide="lightbulb" class="w-5 h-5 text-indigo-400"></i>
          </div>
          <div>
            <h4 class="text-sm font-semibold text-indigo-300 mb-1" data-i18n="geo.proTipTitle">Pro Tip: 100% Private & Native</h4>
            <p class="text-sm text-gray-300" data-i18n="geo.proTipDesc">
              Unlike cloud services, this tool runs natively in your browser. This means your files are <strong>never uploaded to the internet</strong>, saving you bandwidth and guaranteeing absolute privacy.
            </p>
          </div>
        </div>`;

const regex =
  /(<p class="[^"]*mb-6[^"]*" data-i18n="tools:[^"]+">[\s\S]*?<\/p>)/;

const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.html'));
let updatedCount = 0;

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  // Skip if already contains the GEO block
  if (content.includes('GEO / Pro Tip Section')) {
    continue;
  }

  if (regex.test(content)) {
    content = content.replace(regex, `$1\n${geoBlock}`);
    fs.writeFileSync(filePath, content, 'utf-8');
    updatedCount++;
    console.log(`Updated ${file}`);
  } else {
    console.warn(`Could not find target paragraph in ${file}`);
  }
}

console.log(`\nSuccessfully injected GEO block into ${updatedCount} files.`);
