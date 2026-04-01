const http=require("http");
http.createServer((req,res)=>{
  res.setHeader("Content-Type","application/json");
  if(req.method==="GET"&&req.url==="/users"){
    const data={
      users: ["Arun","Priya","Kiran"]
    };
    res.writeHead(200);
    res.end(JSON.stringify(data));
  }
  else if (req.method==="GET"&&req.url==="/products") {
    const data={
      products:["Laptop","Phone","Tablet"]
    };
    res.writeHead(200);
    res.end(JSON.stringify(data));
  }
  else{
    res.writeHead(404);
    res.end(JSON.stringify({error:"Not found" }));
  }
}).listen(3000,()=>{console.log("Server running")});