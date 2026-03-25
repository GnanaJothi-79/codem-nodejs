const fs=require("fs");
fs.readdir("documents",(err,files)=>{
  if(err){
    console.error("Error reading directory:",err);
    return;
  }
  const fileCount=files.length;
  console.log(`Total Files in documents folder: ${fileCount}`);
});