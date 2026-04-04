import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const excludeDirs = ['node_modules', '.git', 'dist', '.gemini', 'tmp'];
const extensions = ['.html', '.md', '.json', '.js', '.ts', '.vue', '.css'];

let updatedFiles = 0;

function replaceInFile(filePath) {
  const ext = path.extname(filePath);
  if (!extensions.includes(ext)) return;

  let content = fs.readFileSync(filePath, 'utf-8');
  if (content.includes('LocalEdit')) {
    // global string replace
    const updated = content.split('LocalEdit').join('LocalEdit');
    fs.writeFileSync(filePath, updated, 'utf-8');
    updatedFiles++;
    console.log(`Updated: ${path.relative(rootDir, filePath)}`);
  }
}

function processDirectory(directory) {
  const items = fs.readdirSync(directory);
  for (const item of items) {
    if (excludeDirs.includes(item)) continue;
    const fullPath = path.join(directory, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else {
      replaceInFile(fullPath);
    }
  }
}

processDirectory(rootDir);
console.log(
  `\nFinished renaming "LocalEdit" to "LocalEdit" in ${updatedFiles} files.`
);
