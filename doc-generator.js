const fs = require("fs");
const path = require("path");

const folderPath = ".";

function generateDocs() {
    const files = fs.readdirSync(folderPath);

    let docContent = "# Project Documentation\n\n";

    files.forEach(file => {
        docContent += `## File: ${file}\n`;
        docContent += `- Path: ${path.join(folderPath, file)}\n\n`;
    });

    fs.writeFileSync("README_GENERATED.md", docContent);
    console.log("Documentation Generated ✅");
}

generateDocs();