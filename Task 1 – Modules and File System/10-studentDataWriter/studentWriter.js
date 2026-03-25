const fs=require("fs");
function saveStudent(name,age){
  const data=`${name}-${age}\n`;
  fs.appendFile("students.txt",data,(err)=>{
    if(err){
      console.error("Error saving student:",err);
      return;
    }
    console.log(`saved: ${name}-${age}`);
  });
}
module.exports=saveStudent;