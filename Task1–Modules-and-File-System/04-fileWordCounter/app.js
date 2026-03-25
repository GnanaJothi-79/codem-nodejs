const fs=require("fs");
fs.readFile("paragraph.txt","utf8",(err,data)=>{
  if(err){
    console.error("Error reading file:",err);
    return;
  }
  const words=data.trim().split(/\s+/);
  const wordCount=words.length;
  console.log(`Total Words: ${wordCount}`);
});