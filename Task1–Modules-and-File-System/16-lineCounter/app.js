const fs=require("fs");
fs.readFile("story.txt","utf8",(err, data) => {
  if(err){
    console.error("Error reading file:",err);
    return;
  }
  const lines=data.split("\n").filter(line=>line.trim()!=="");
  const lineCount=lines.length;
  console.log(`Total Lines: ${lineCount}`);
});
