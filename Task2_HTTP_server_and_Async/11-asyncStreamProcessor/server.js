const http=require("http");
function parseJSON(data){
  return new Promise((resolve,reject)=>{
    try{
      const parsed=JSON.parse(data);
      resolve(parsed);
    }catch(err){
      reject(new Error("Invalid JSON"));
    }
  });
}
function validateSchema(obj){
  return new Promise((resolve, reject)=>{
    if (obj.name &&obj.age &&obj.email){
      resolve(obj);
    }else{
      reject(new Error("Validation failed"));
    }
  });
}
function transformData(obj){
  return new Promise((resolve)=>{
    const transformed={
      name:obj.name.toUpperCase(),
      age:obj.age,
      email:"xyz@gmail.com"
    };
    resolve(transformed);
  });
}
function buildResponse(obj){
  return{
    success:true,
    data:obj
  };
}
const server=http.createServer((req,res)=>{
  if(req.method==="POST"&&req.url==="/process"){
    let body="";
    req.on("data",chunk=>{
      body+=chunk;
    });
    req.on("end",()=>{
      parseJSON(body)
        .then(validateSchema)
        .then(transformData)
        .then(data=>{
          const response=buildResponse(data);
          res.writeHead(200,{"Content-Type":"application/json"});
          res.end(JSON.stringify(response));
        })
        .catch(err=>{
          res.writeHead(400,{"Content-Type":"application/json" });
          res.end(JSON.stringify({error:err.message}));
        });
    });
  }
  else{
    res.writeHead(404);
    res.end("Not Found");
  }
});
server.listen(3000, () => {
  console.log("Server running");
});