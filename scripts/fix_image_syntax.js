
const fs = require('fs');
const path = require('path');

const CONTENT_DIR = 'C:\\Users\\tyk\\Downloads\\math-notes-app\\content';

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
    });
}

walkDir(CONTENT_DIR, (filePath) => {
    if (filePath.endsWith('.mdx')) {
        let content = fs.readFileSync(filePath, 'utf-8');
        let original = content;

        // Regex to find <img src="..." ... /> and convert to ![alt](src)
        // Matches <img ... src="VALUE" ... > loosely
        // We assume src is double quoted as per my previous script
        // We capture the src.

        // Case 1: <img src="URL" ... />
        // Note: the previous script used double quotes for src.
        const regex = /<img\s+src="([^"]+)"[^>]*\/>/g;

        let newContent = content.replace(regex, (match, src) => {
            return `![image](${src})`;
        });

        // Also handle the case where it might be single quoted or slightly different if users edit?
        // But mostly it should be what my script output: <img src="..." alt="..." className="..." />

        if (newContent !== original) {
            console.log(`Fixed images in ${path.basename(filePath)}`);
            fs.writeFileSync(filePath, newContent);
        }
    }
});
