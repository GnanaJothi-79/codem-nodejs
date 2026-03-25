// app.js

const fs = require("fs");

// Read file
fs.readFile("story.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }

  // Split by newline
  const lines = data.split("\n").filter(line => line.trim() !== "");

  const lineCount = lines.length;

  console.log(`Total Lines: ${lineCount}`);
});