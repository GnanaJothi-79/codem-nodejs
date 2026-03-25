const fs=require("fs");
const createGreeting=require("./greeting");
fs.readFile("names.txt","utf8",(err,data)=>{
  if(err){
    console.error("error reading file:",err);
    return;
  }
  const names=data.split("\n");
  const greetings=names.filter(name=>name.trim()!=="")
    .map(name=>createGreeting(name.trim())).join("\n");
  fs.writeFile("greetings.txt",greetings,(err)=>{
    if(err){
      console.error("Error writing file:",err);
      return;
    }
    console.log("Greetings file created successfully");
  });
});