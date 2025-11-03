const fs = require('fs');
const path = require('path');

// Read the HTML file
let html = fs.readFileSync('index.html', 'utf8');

// Replace the inline script with external script reference
html = html.replace(/<script>[\s\S]*?<\/script>\s*<\/body>\s*<\/html>/, 
    '<script src="src/app.js"></script><script>\n        // Initialize functionality when DOM is loaded\n        document.addEventListener(\'DOMContentLoaded\', function() {\n            initializeCart();\n            initializeSmoothScroll();\n        });\n    </script>\n</body>\n</html>');

// Write the updated HTML back to the file
fs.writeFileSync('index.html', html);

console.log('HTML file updated successfully!');