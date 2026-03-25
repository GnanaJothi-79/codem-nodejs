const fs=require("fs");
fs.readdir("assets",(err,files)=>{
  if(err){
    console.error("error reading directory:",err);
    return;
  }
  const fileList=files.join("\n");
  fs.writeFile("fileList.txt",fileList,(err)=>{
    if(err){
      console.error("error writing file:",err);
      return;
    }
    console.log("File list saved successfully");
  });
});