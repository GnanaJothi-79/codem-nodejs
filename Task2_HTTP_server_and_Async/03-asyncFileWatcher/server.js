const fs=require("fs");
function readFile(filename){
  console.log("Reading file...");
  return fs.promises.readFile(filename,"utf-8");
}
function parseContent(content){
  const lines=content.split("\n");
  const filtered=lines.filter(line=>line.trim()!== "");
  const removed=lines.length-filtered.length;
  console.log(`Parsing ${lines.length} lines,${removed} empty removed`);
  return filtered;
}
function saveProcessed(lines){
  return fs.promises.writeFile("output.txt",lines.join("\n"))
    .then(()=>console.log("Saved to output.txt"));
}
function watchAndProcess(filename){
  fs.watch(filename,(eventType)=>{
    if (eventType==="change") {
      console.log(`File changed: ${filename}`);
      readFile(filename)
        .then(parseContent)
        .then(saveProcessed)
        .catch(err => console.error("Error:", err.message));
    }
  });
}
watchAndProcess("data.txt");