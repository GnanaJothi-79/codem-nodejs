const fs=require("fs");
function logTime(message){
  const now=new Date();
  const formattedTime=now.toISOString().replace("T"," ").split(".")[0];
  const logMessage=`${formattedTime}-${message}\n`;
  fs.appendFile("timeLog.txt",logMessage, (err)=>{
    if (err){
      console.error("error logging time:",err);
      return;
    }
    console.log("Logged:",logMessage.trim());
  });
}
module.exports=logTime;