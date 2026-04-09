const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src');

function findAndReplaceStrings(dir) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      findAndReplaceStrings(filePath);
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      if (filePath.includes('tentang\\page.tsx') || filePath.includes('tentang/page.tsx')) return;
      
      let content = fs.readFileSync(filePath, 'utf-8');
      const original = content;
      
      content = content.replace(/KINETIC/g, 'FOX TRAVEL');
      content = content.replace(/Kinetic/g, 'Fox Travel');
      
      if (original !== content) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`Updated: ${filePath}`);
      }
    }
  });
}

findAndReplaceStrings(directoryPath);
