const fs=require("fs");
fs.readFile("text.txt","utf8",(err,data)=>{
  if(err){
    console.error("error reading file:",err);
    return;
  }
  const words=data.toLowerCase().split(/\s+/).filter(word=>word.trim()!=="");
  const uniqueWords=[...new Set(words)];
  const output=uniqueWords.join("\n");
  fs.writeFile("uniqueWords.txt",output,(err)=>{
    if(err){
      console.error("error writing file:",err);
      return;
    }
    console.log("unique words saved successfully");
  });
});