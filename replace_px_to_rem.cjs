const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function roundTo(num, decimals) {
    const t = Math.pow(10, decimals);
    return Math.round(num * t) / t;
}

function processFile(filePath) {
    const ext = path.extname(filePath);
    if (['.jsx', '.js', '.tsx', '.ts'].includes(ext)) {
        let content = fs.readFileSync(filePath, 'utf-8');
        let hasChanges = false;

        // Convert text-[XXpx] to text-[YYrem]
        const textRegex = /text-\[\s*(\d+(?:\.\d+)?)\s*px\s*\]/g;
        content = content.replace(textRegex, (match, pxValue) => {
            const remValue = roundTo(parseFloat(pxValue) / 16, 4);
            hasChanges = true;
            return `text-[${remValue}rem]`;
        });

        // Convert leading-[XXpx] to leading-[YYrem]
        const leadingRegex = /leading-\[\s*(\d+(?:\.\d+)?)\s*px\s*\]/g;
        content = content.replace(leadingRegex, (match, pxValue) => {
            const remValue = roundTo(parseFloat(pxValue) / 16, 4);
            hasChanges = true;
            return `leading-[${remValue}rem]`;
        });

        if (hasChanges) {
            fs.writeFileSync(filePath, content, 'utf-8');
            console.log(`Updated: ${filePath}`);
        }
    }
}

function walkDir(dir) {
    const items = fs.readdirSync(dir);
    for (const item of items) {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            walkDir(fullPath);
        } else {
            processFile(fullPath);
        }
    }
}

walkDir(srcDir);
console.log('Done converting px to rem.');
