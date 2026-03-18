const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\Arshdeep Singh\\.gemini\\antigravity\\brain\\264b7e1a-f936-46ce-8bda-ea379bc1d881';
const destDir = 'd:\\client-project\\clean-up\\public\\images';

const files = {
    'hero_cleaning_service_png_1773851794349.png': 'hero.png',
    'before_after_cleaning_png_1773851822147.png': 'before_after.png',
    'office_cleaning_png_1773851842574.png': 'office.png',
    'home_cleaning_png_1773851862550.png': 'home.png'
};

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

for (const [srcName, destName] of Object.entries(files)) {
    const srcPath = path.join(srcDir, srcName);
    const destPath = path.join(destDir, destName);
    
    if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied ${srcName} to ${destName}`);
    } else {
        console.error(`Source file not found: ${srcPath}`);
    }
}
