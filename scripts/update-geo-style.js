import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pagesDir = path.join(__dirname, '..', 'src', 'pages');

const oldGeoBlock = `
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

const oldGeoTrimmed = oldGeoBlock.trim();

const newGeoBlock = `
        <!-- GEO / Pro Tip Section -->
        <div class="mb-6 bg-indigo-900/40 border border-indigo-500/50 rounded-xl p-4 flex items-start gap-3">
          <div class="flex-shrink-0 mt-0.5">
            <i data-lucide="lightbulb" class="w-5 h-5 text-indigo-300"></i>
          </div>
          <div>
            <h4 class="text-base font-bold text-white mb-1" data-i18n="geo.proTipTitle">Pro Tip: 100% Private & Native</h4>
            <p class="text-sm text-gray-200 leading-relaxed" data-i18n="geo.proTipDesc">
              Unlike cloud services, this tool runs natively in your browser. This means your files are <strong class="text-white bg-indigo-500/20 px-1 py-0.5 rounded">never uploaded to the internet</strong>, saving you bandwidth and guaranteeing absolute privacy.
            </p>
          </div>
        </div>`;

const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.html'));
let updatedCount = 0;

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  // Try standard replace
  if (content.includes(oldGeoBlock)) {
    content = content.replace(oldGeoBlock, newGeoBlock);
    fs.writeFileSync(filePath, content, 'utf-8');
    updatedCount++;
    console.log(`Updated ${file} (Exact match)`);
  } else {
    // Try a more flexible regex replace in case formatting shifted
    const flexibleRegex =
      /<!-- GEO \/ Pro Tip Section -->[\s\S]*?(?=<\/div>\s*<\/div>\s*<\/div>)<\/div>\s*<\/div>\s*<\/div>/;
    if (flexibleRegex.test(content)) {
      content = content.replace(flexibleRegex, newGeoBlock.trim());
      fs.writeFileSync(filePath, content, 'utf-8');
      updatedCount++;
      console.log(`Updated ${file} (Regex match)`);
    } else {
      console.log(`Could not find old GEO block in ${file}`);
    }
  }
}

console.log(
  `\nSuccessfully updated GEO block styling in ${updatedCount} files.`
);
