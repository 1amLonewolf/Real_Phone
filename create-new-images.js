// Script to create new image files for the Real Phone project
const fs = require('fs');

// SVG content for each image
const svgs = {
    'camera.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#8ecdff"/>
        <circle cx="100" cy="100" r="80" fill="#9c27b0"/>
        <path d="M80 70 L120 70 L130 100 L120 130 L80 130 L70 100 Z" fill="white"/>
    </svg>`,

    'processor.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#6200ea"/>
        <rect x="40" y="40" width="120" height="120" rx="10" fill="white"/>
        <path d="M70 70 L130 70 L130 130 L70 130 Z" fill="#ff4081"/>
    </svg>`,

    'display.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#ff4081"/>
        <rect x="30" y="50" width="140" height="100" rx="10" fill="white"/>
        <rect x="40" y="60" width="120" height="80" fill="#8ecdff"/>
        <circle cx="100" cy="170" r="10" fill="#6200ea"/>
    </svg>`,

    'battery.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#ffcc00"/>
        <rect x="50" y="60" width="100" height="80" rx="10" fill="white"/>
        <rect x="60" y="70" width="80" height="60" fill="#6200ea"/>
        <rect x="15" y="90" width="10" height="20" fill="#ffcc00"/>
    </svg>`,

    'logo.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#6200ea"/>
        <circle cx="100" cy="100" r="70" fill="white"/>
        <circle cx="100" cy="100" r="50" fill="#ff4081"/>
        <circle cx="100" cy="100" r="30" fill="#8ecdff"/>
    </svg>`,
    
    'badge.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#9c27b0"/>
        <path d="M50 50 L150 50 L150 150 L50 150 Z" fill="white"/>
        <circle cx="100" cy="80" r="20" fill="#ffcc00"/>
        <rect x="70" y="110" width="60" height="30" fill="#8ecdff"/>
    </svg>`,

    'stamp.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#ff4081"/>
        <rect x="50" y="60" width="100" height="80" rx="15" fill="white"/>
        <path d="M80 80 L120 80 L125 100 L120 120 L80 120 L75 100 Z" fill="#9c27b0"/>
    </svg>`
};

// Save each SVG as a file
for (const [filename, svgContent] of Object.entries(svgs)) {
    fs.writeFileSync(filename, svgContent);
    console.log(`Created ${filename}`);
}

// Create a simple HTML file to view the images
const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Real Phone New Images</title>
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
        <h1>Real Phone New Images</h1>
        <p>These SVG images have been created. You can view them below or open them directly in your browser to save as needed.</p>
    </div>
    <div class="image-container">
        <div class="image-item">
            <img src="camera.svg" alt="Camera">
            <h3>Camera</h3>
        </div>
        <div class="image-item">
            <img src="processor.svg" alt="Processor">
            <h3>Processor</h3>
        </div>
        <div class="image-item">
            <img src="display.svg" alt="Display">
            <h3>Display</h3>
        </div>
        <div class="image-item">
            <img src="battery.svg" alt="Battery">
            <h3>Battery</h3>
        </div>
        <div class="image-item">
            <img src="logo.svg" alt="Logo">
            <h3>Logo</h3>
        </div>
        <div class="image-item">
            <img src="badge.svg" alt="Badge">
            <h3>Badge</h3>
        </div>
        <div class="image-item">
            <img src="stamp.svg" alt="Stamp">
            <h3>Stamp</h3>
        </div>
    </div>
</body>
</html>
`;

fs.writeFileSync('new-images-preview.html', htmlContent);
console.log('Created new-images-preview.html to view the new images');