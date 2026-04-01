const http=require("http");
function unstableDB(){
  return new Promise((resolve,reject)=>{
    const success=Math.random()>0.7;
    setTimeout(()=>{
      if(success){
        resolve(["DB Data 1","DB Data 2"]);
      }else{
        reject("DB Error");
      }
    },200);
  });
}
function fallbackData(){
  return ["Cached Data 1","Cached Data 2"];
}
async function getDataWithRetry(){
  const delays=[500, 1000, 2000];
  for (let i=0;i<delays.length;i++){
    try{
      const data=await unstableDB();
      return {source:"database",data};
    } catch(err){
      if(i<delays.length-1){
        console.log(`Attempt ${i+1} failed — retrying in ${delays[i]}ms`);
        await new Promise(res=>setTimeout(res,delays[i]));
      }else{
        console.log(`Attempt ${i+1} failed — using fallback`);
        return {source: "cache",data: fallbackData() };
      }
    }
  }
}
const server=http.createServer(async (req,res)=>{
  if(req.method==="GET"&&req.url==="/data"){
    const result=await getDataWithRetry();
    res.writeHead(200,{"Content-Type":"application/json"});
    res.end(JSON.stringify(result));
  }else{
    res.writeHead(404);
    res.end("Not Found");
  }
});
server.listen(3000,()=>{
  console.log("Server running");
});