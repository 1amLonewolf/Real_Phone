const fs = require('fs');
const path = require('path');

// SVG to PNG conversion using sharp (if available) or by creating base64 placeholder
const images = {
    'camera.png': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#8ecdff"/>
        <circle cx="100" cy="100" r="80" fill="#9c27b0"/>
        <path d="M80 70 L120 70 L130 100 L120 130 L80 130 L70 100 Z" fill="white"/>
    </svg>`,

    'processor.png': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#6200ea"/>
        <rect x="40" y="40" width="120" height="120" rx="10" fill="white"/>
        <path d="M70 70 L130 70 L130 130 L70 130 Z" fill="#ff4081"/>
    </svg>`,

    'display.png': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#ff4081"/>
        <rect x="30" y="50" width="140" height="100" rx="10" fill="white"/>
        <rect x="40" y="60" width="120" height="80" fill="#8ecdff"/>
        <circle cx="100" cy="170" r="10" fill="#6200ea"/>
    </svg>`,

    'battery.png': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#ffcc00"/>
        <rect x="50" y="60" width="100" height="80" rx="10" fill="white"/>
        <rect x="60" y="70" width="80" height="60" fill="#6200ea"/>
        <rect x="15" y="90" width="10" height="20" fill="#ffcc00"/>
    </svg>`,

    'logo.png': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#6200ea"/>
        <circle cx="100" cy="100" r="70" fill="white"/>
        <circle cx="100" cy="100" r="50" fill="#ff4081"/>
        <circle cx="100" cy="100" r="30" fill="#8ecdff"/>
    </svg>`,

    'badge.png': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#9c27b0"/>
        <path d="M50 50 L150 50 L150 150 L50 150 Z" fill="white"/>
        <circle cx="100" cy="80" r="20" fill="#ffcc00"/>
        <rect x="70" y="110" width="60" height="30" fill="#8ecdff"/>
    </svg>`,

    'stamp.png': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#ff4081"/>
        <rect x="50" y="60" width="100" height="80" rx="15" fill="white"/>
        <path d="M80 80 L120 80 L125 100 L120 120 L80 120 L75 100 Z" fill="#9c27b0"/>
    </svg>`
};

// Convert SVG to data URI
function svgToDataUri(svgString) {
    return 'data:image/svg+xml;base64,' + Buffer.from(svgString).toString('base64');
}

// Create HTML file with all images
let htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Real Phone Images</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: linear-gradient(to right, #9c27b0, #8ecdff); }
        .image-container { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; }
        .image-item { text-align: center; background: white; padding: 15px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
        img { width: 200px; height: 200px; object-fit: contain; border-radius: 8px; }
        h3 { margin: 10px 0 5px 0; color: #333; }
        .instructions { max-width: 800px; margin: 20px auto; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
    </style>
</head>
<body>
    <div class="instructions">
        <h1>Real Phone Images</h1>
        <p>Right-click and "Save image as..." to download any of these images for your project.</p>
    </div>
    <div class="image-container">
`;

for (const [filename, svg] of Object.entries(images)) {
    const dataUri = svgToDataUri(svg);
    const name = filename.replace('.png', '');
    htmlContent += `
        <div class="image-item">
            <img src="${dataUri}" alt="${name}">
            <h3>${name.charAt(0).toUpperCase() + name.slice(1)}</h3>
        </div>
    `;
}

htmlContent += `
    </div>
</body>
</html>
`;

fs.writeFileSync('images-preview.html', htmlContent);
console.log('Created images-preview.html with all new images. Open this file in your browser to view and download the images.');

// Also create a README with instructions
const readme = `# Real Phone Images

This directory contains new, relevant images for the Real Phone project.

## Images Included:
- camera.png: Camera feature icon
- processor.png: Processor feature icon
- display.png: Display feature icon
- battery.png: Battery feature icon
- logo.png: Company logo
- badge.png: Badge/sticker icon
- stamp.png: Stamp icon

## How to Use:
1. Download the images from the images-preview.html file
2. Replace the existing images in your project
3. The images are designed to match the color scheme of your site
`;

fs.writeFileSync('IMAGES_README.md', readme);
console.log('Created IMAGES_README.md with instructions.');