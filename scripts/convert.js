
const fs = require('fs');
const path = require('path');

const SOURCE_DIR = 'C:\\Users\\tyk\\Downloads\\Math';
const OUTPUT_DIR = path.join(__dirname, '../content');

function convertNotebookToMdx(filePath, relativePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const json = JSON.parse(content);

    const cells = json.cells || [];
    let mdxContent = '';

    // Extract title from filename
    const filename = path.basename(filePath, '.ipynb');
    const category = path.dirname(relativePath) === '.' ? 'General' : path.dirname(relativePath);

    // Frontmatter
    mdxContent += `---
title: "${filename}"
category: "${category}"
date: "${new Date().toISOString().split('T')[0]}"
---

`;

    cells.forEach(cell => {
        if (cell.cell_type === 'markdown') {
            const source = Array.isArray(cell.source) ? cell.source.join('') : cell.source;
            mdxContent += source + '\n\n';
        } else if (cell.cell_type === 'code') {
            const source = Array.isArray(cell.source) ? cell.source.join('') : cell.source;
            if (source.trim()) {
                mdxContent += '```python\n' + source + '\n```\n\n';
            }
        }
    });

    return mdxContent;
}

function walkDir(dir, relativePath = '') {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        const newRelative = path.join(relativePath, file);

        if (stat.isDirectory()) {
            // Skip .git or other hidden dirs if any, though likely not in Math
            if (file.startsWith('.')) return;
            walkDir(fullPath, newRelative);
        } else if (file.endsWith('.ipynb')) {
            console.log(`Converting ${newRelative}...`);
            const mdx = convertNotebookToMdx(fullPath, newRelative);

            // Enhance: Clean up some common latex issues if needed
            // For now raw is fine as remark-math handles $...$

            // Output file
            // Flatten structure or keep? Let's keep structure but put in content dir
            // Actually for simple blog structure, flat with category in frontmatter might be easier, 
            // but folders are cleaner.

            const outputSubDir = path.join(OUTPUT_DIR, path.dirname(newRelative));
            if (!fs.existsSync(outputSubDir)) {
                fs.mkdirSync(outputSubDir, { recursive: true });
            }

            const outputName = path.basename(file, '.ipynb') + '.mdx';
            fs.writeFileSync(path.join(outputSubDir, outputName), mdx);
        }
    });
}

if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
}

console.log('Starting conversion...');
walkDir(SOURCE_DIR);
console.log('Conversion complete.');
