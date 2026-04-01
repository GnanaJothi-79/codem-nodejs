const http=require("http");
const url=require("url");
let jobs=[];
let idCounter=1;
function processJob(job){
  setTimeout(()=>{
    job.status="running";
    setTimeout(()=>{
      job.status="done";
    },Math.random()*3000+1000); 
  },0);
}
const server=http.createServer((req,res)=>{
  const parsedUrl=url.parse(req.url,true);
  if (req.method==="POST"&& parsedUrl.pathname==="/jobs"){
    const job={
      id:idCounter++,
      type:"default",
      status:"queued"
    };
    jobs.push(job);
    processJob(job);
    res.writeHead(200,{ "Content-Type": "application/json"});
    res.end(JSON.stringify({ id: job.id,status: job.status}));
  }
  else if(req.method==="GET"&& parsedUrl.pathname==="/jobs") {
    res.writeHead(200,{ "Content-Type": "application/json" });
    res.end(JSON.stringify(jobs));
  }
  else if (req.method==="GET"&& parsedUrl.pathname.startsWith("/jobs/")){
    const id=parseInt(parsedUrl.pathname.split("/")[2]);
    const job=jobs.find(j =>j.id===id);
    if(job){
      res.writeHead(200,{ "Content-Type": "application/json"});
      res.end(JSON.stringify({ id: job.id,status: job.status}));
    }else{
      res.writeHead(404);
      res.end("Job not found");
    }
  }
  else{
    res.writeHead(404);
    res.end("Route not found");
  }
});
server.listen(3000,()=>{
  console.log("Server running");
});