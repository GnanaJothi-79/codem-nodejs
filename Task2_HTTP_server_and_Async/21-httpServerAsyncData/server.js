const http=require("http");
function getUsers(){
  return new Promise((res,rej)=>{
    setTimeout(()=>{
      res(["Arun", "Priya", "Kiran"]);
    },300);
  });
}
function getOrders(){
  return new Promise((res,rej) =>{
    setTimeout(()=>{
      res([101,102,103,104]);
    },400);
  });
}
http.createServer(async (req,res)=>{
  res.setHeader("Content-Type","application/json");
  if (req.method==="GET"&& req.url==="/summary") {
    try {
      const [users,orders]=await Promise.all([getUsers(),getOrders()]);
      const response={
        users,
        orders,
        totalUsers:users.length,
        totalOrders:orders.length
      };
      res.writeHead(200);
      res.end(JSON.stringify(response));
    } catch(err){
      res.writeHead(500);
      res.end(JSON.stringify({error:"Failed to fetch data" }));
    }
  }else{
    res.writeHead(404);
    res.end(JSON.stringify({error:"Not found" }));
  }
}).listen(3000,()=> console.log("Server running"));