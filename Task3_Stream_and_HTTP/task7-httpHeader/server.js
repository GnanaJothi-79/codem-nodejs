const http=require('http');
const server=http.createServer((req,res)=>{
    console.log("Headers Received:");
    for(let key in req.headers){
        console.log(`${key}: ${req.headers[key]}`);
    }
    console.log();
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end("Headers received successfully");
});
server.listen(3000,()=>{
    console.log("Server running");
});