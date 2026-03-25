const fs=require("fs");
const searchWord="node.js";
fs.readFile("article.txt","utf8",(err,data)=>{
  if(err){
    console.error("error reading file:",err);
    return;
  }
  const regex=new RegExp(searchWord,"g");
  const matches=data.match(regex);
  const count=matches?matches.length:0;
  console.log(`word "${searchWord}" found ${count} times`);
});