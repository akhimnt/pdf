import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pagesDir = path.join(__dirname, '..', 'src', 'pages');

const flexibleRegex =
  /\n* *<!-- GEO \/ Pro Tip Section -->[\s\S]*?(?=<\/div>\s*<\/div>\s*<\/div>)<\/div>\s*<\/div>\s*<\/div>/g;

const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.html'));
let removedCount = 0;

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  // Strict string replacement for both known versions just in case regex misses
  const exactNew = `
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

  const exactOld = `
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

  if (content.includes('GEO / Pro Tip Section')) {
    if (content.includes(exactNew)) {
      content = content.replace(exactNew, '');
    } else if (content.includes(exactOld)) {
      content = content.replace(exactOld, '');
    } else {
      content = content.replace(flexibleRegex, '');
    }
    fs.writeFileSync(filePath, content, 'utf-8');
    removedCount++;
    console.log(`Removed from ${file}`);
  }
}

console.log(`\nSuccessfully removed GEO block from ${removedCount} files.`);
