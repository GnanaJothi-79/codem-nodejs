const http=require("http");
function authService(token){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      if (token==="valid-token"){
        resolve({userId: 1});
      }else{
        reject({status:401,message:"Unauthorized"});
      }
    }, 300);
  });
}
function userService(userId){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve({
        name:"jothi",
        email:"jothi@mail.com",
        plan:"pro",
      });
    }, 500);
  });
}
function billingService(userId){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve({
        due:1200,
        nextDate:"2026-05-01",
      });
    },400);
  });
}
const server=http.createServer(async (req, res)=>{
  if (req.method==="GET"&& req.url==="/profile"){
    const token=req.headers["x-auth"];
    try {
      const auth=await authService(token);
      const [user,billing]=await Promise.all([
        userService(auth.userId),
        billingService(auth.userId),
      ]);
      const response={user,billing,};
      res.writeHead(200,{ "Content-Type":"application/json"});
      res.end(JSON.stringify(response));
    } catch(err){
      res.writeHead(err.status||500,{"Content-Type": "application/json",});
      res.end(JSON.stringify({ error:err.message||"Server Error" }));
    }
  } else {
    res.writeHead(404,{ "Content-Type": "application/json"});
    res.end(JSON.stringify({error:"Not found"}));
  }
});
server.listen(3000,()=>{ console.log("Server running")});