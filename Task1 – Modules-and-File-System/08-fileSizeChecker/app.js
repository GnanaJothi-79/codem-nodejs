const fs=require("fs");
const fileName=process.argv[2];
if (!fileName) {
  console.log("please provide a filename");
  return;
}
fs.stat(fileName,(err,stats)=>{
  if(err){
    console.error("error:",err.message);
    return;
  }
  console.log(`File: ${fileName}, Size: ${stats.size} bytes`);
});