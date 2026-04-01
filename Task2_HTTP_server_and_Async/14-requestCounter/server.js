const http=require("http");
let totalRequests=0;
let successCount=0;
let errorCount=0;
let totalResponseTime=0;
const server=http.createServer((req,res)=>{
  const startTime=Date.now();
  totalRequests++;
  function sendResponse(status,data){
    const endTime=Date.now();
    const responseTime=endTime-startTime;
    totalResponseTime+=responseTime;
    if(status>=200&&status<300){
      successCount++;
    }else{
      errorCount++;
    }
    res.writeHead(status,{"Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  }
  if(req.method==="GET" &&req.url==="/hello"){
    const delay=Math.floor(Math.random()* 400)+100; 
    setTimeout(()=>{
      sendResponse(200,{message:"Hello World" });
    },delay);
  }
  else if(req.method==="GET"&& req.url==="/fail") {
    sendResponse(500,{ error:"Internal Server Error" });
  }
  else if(req.method==="GET"&&req.url==="/stats") {
    const avg=totalRequests===0?0:Math.floor(totalResponseTime/totalRequests);
    sendResponse(200,{totalRequests,successCount, errorCount, avgResponseTime: `${avg}ms`,});
  }
  else{
    sendResponse(404,{ error: "Not Found" });
  }
});
server.listen(3000,()=>{console.log("Server running")});