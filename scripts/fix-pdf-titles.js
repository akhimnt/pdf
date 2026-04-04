import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pagesDir = path.join(__dirname, '..', 'src', 'pages');
const toolsJsonPath = path.join(
  __dirname,
  '..',
  'public',
  'locales',
  'en',
  'tools.json'
);

const mapping = {
  'add-attachments': { html: 'Add Attachments to PDF', json: 'addAttachments' },
  'add-blank-page': { html: 'Add Blank Page to PDF', json: 'addBlankPage' },
  'add-page-labels': { html: 'Add Page Labels to PDF', json: 'addPageLabels' },
  'add-stamps': { html: 'Add Stamps to PDF', json: 'addStamps' },
  'add-watermark': { html: 'Add Watermark to PDF', json: 'addWatermark' },
  'adjust-colors': { html: 'Adjust PDF Colors', json: 'adjustColors' },
  'alternate-merge': {
    html: 'Alternate & Mix PDF Pages',
    json: 'alternateMix',
  },
  'background-color': {
    html: 'Change PDF Background Color',
    json: 'backgroundColor',
  },
  'bates-numbering': {
    html: 'Add Bates Numbering to PDF',
    json: 'batesNumbering',
  },
  bookmark: { html: 'Edit PDF Bookmarks', json: 'editBookmarks' },
  'change-permissions': {
    html: 'Change PDF Permissions',
    json: 'changePermissions',
  },
  'combine-single-page': {
    html: 'Combine PDF to Single Page',
    json: 'combineToSinglePage',
  },
  'delete-pages': { html: 'Delete Pages from PDF', json: 'deletePages' },
  'divide-pages': { html: 'Divide PDF Pages', json: 'dividePages' },
  'edit-attachments': { html: 'Edit PDF Attachments', json: 'editAttachments' },
  'edit-metadata': { html: 'Edit PDF Metadata', json: 'editMetadata' },
  'extract-attachments': {
    html: 'Extract PDF Attachments',
    json: 'extractAttachments',
  },
  'extract-images': { html: 'Extract Images from PDF', json: 'extractImages' },
  'extract-pages': { html: 'Extract Pages from PDF', json: 'extractPages' },
  'extract-tables': { html: 'Extract Tables from PDF', json: 'extractTables' },
  'fix-page-size': { html: 'Fix PDF Page Size', json: 'fixPageSize' },
  'font-to-outline': {
    html: 'Convert PDF Font to Outline',
    json: 'fontToOutline',
  },
  'form-creator': { html: 'PDF Form Creator', json: 'createPdfForm' },
  'form-filler': { html: 'PDF Form Filler', json: 'pdfFormFiller' },
  'header-footer': { html: 'Add Header & Footer to PDF', json: 'headerFooter' },
  'invert-colors': { html: 'Invert PDF Colors', json: 'invertColors' },
  'organize-pdf': {
    html: 'Duplicate & Organize PDF',
    json: 'duplicateOrganize',
  },
  'page-dimensions': {
    html: 'Change PDF Page Dimensions',
    json: 'pageDimensions',
  },
  'page-numbers': { html: 'Add Page Numbers to PDF', json: 'pageNumbers' },
  'remove-annotations': {
    html: 'Remove PDF Annotations',
    json: 'removeAnnotations',
  },
  'remove-blank-pages': {
    html: 'Remove Blank Pages from PDF',
    json: 'removeBlankPages',
  },
  'remove-metadata': { html: 'Remove PDF Metadata', json: 'removeMetadata' },
  'remove-restrictions': {
    html: 'Remove PDF Restrictions',
    json: 'removeRestrictions',
  },
  'reverse-pages': { html: 'Reverse PDF Pages', json: 'reversePages' },
  'rotate-custom': {
    html: 'Rotate PDF by Custom Degrees',
    json: 'rotateCustom',
  },
  'scanner-effect': {
    html: 'Add Scanner Effect to PDF',
    json: 'scannerEffect',
  },
  'table-of-contents': {
    html: 'Create PDF Table of Contents',
    json: 'tableOfContents',
  },
  'text-color': { html: 'Change PDF Text Color', json: 'changeTextColor' },
  'view-metadata': { html: 'View PDF Metadata', json: 'viewMetadata' },
  'wasm-settings': { html: 'Advanced PDF Features Settings', json: null },
};

let updatedHtml = 0;
for (const [key, obj] of Object.entries(mapping)) {
  const correctName = obj.html;
  const filename = key + '.html';
  const filePath = path.join(pagesDir, filename);
  if (!fs.existsSync(filePath)) continue;

  let content = fs.readFileSync(filePath, 'utf-8');

  content = content.replace(
    /<title>([^<]*)<\/title>/gi,
    `<title>${correctName} Online Free - PDF Tool | LocalEdit</title>`
  );

  content = content.replace(
    /<meta\s+name="title"\s+content="[^"]*"/gi,
    `<meta name="title" content="${correctName} Online Free - PDF Tool | LocalEdit"`
  );

  // For OG / Twitter, if they exist
  if (content.includes('og:title')) {
    content = content.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"/gi,
      `<meta property="og:title" content="${correctName} Online Free"`
    );
  }
  if (content.includes('twitter:title')) {
    content = content.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"/gi,
      `<meta name="twitter:title" content="${correctName}"`
    );
  }

  // Replace inner h1
  content = content.replace(
    /(<h1[^>]*>)([\s\S]*?)(<\/h1>)/i,
    (match, prefix, inner, suffix) => {
      return `${prefix}\n          ${correctName}\n        ${suffix}`;
    }
  );

  fs.writeFileSync(filePath, content, 'utf-8');
  updatedHtml++;
}
console.log(`Updated ${updatedHtml} HTML files.`);

let toolsData = JSON.parse(fs.readFileSync(toolsJsonPath, 'utf-8'));
let updatedJson = 0;

for (const [key, obj] of Object.entries(mapping)) {
  const jsonKey = obj.json;
  const correctName = obj.html;

  if (jsonKey && toolsData[jsonKey]) {
    if (toolsData[jsonKey].name && !/PDF/i.test(toolsData[jsonKey].name)) {
      toolsData[jsonKey].name = correctName;
      updatedJson++;
    }
  }
}

fs.writeFileSync(toolsJsonPath, JSON.stringify(toolsData, null, 2), 'utf-8');
console.log(`Updated ${updatedJson} objects in tools.json`);
