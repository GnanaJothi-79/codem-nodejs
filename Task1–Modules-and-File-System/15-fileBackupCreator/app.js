const fs=require("fs");
fs.readFile("important.txt","utf8",(err,data)=>{
  if(err){
    console.error("error reading file:",err);
    return;
  }
  fs.writeFile("important_backup.txt",data,(err)=>{
    if(err){
      console.error("error creating backup:",err);
      return;
    }
    console.log("Backup created successfully");
  });
});