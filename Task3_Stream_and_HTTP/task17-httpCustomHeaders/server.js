const http=require('http');
const server=http.createServer((req,res)=>{
    const startTime=Date.now();
    let responseBody="";
    if(req.method==='GET'&&req.url==='/'){
        responseBody="Home Page";
    } 
    else if(req.method==='GET'&&req.url==='/api'){
        responseBody="API Route";
    } 
    else{
        res.writeHead(404,{'Content-Type':'text/html'});
        return res.end("404 Not Found");
    }
    const endTime=Date.now();
    const responseTime=endTime-startTime;
    const headers={
        "X-Powered-By":"Node.js",
        "X-Response-Time":`${responseTime}ms`,
        "Content-Type":"text/html"
    };
    res.writeHead(200, headers);
    console.log("Response Headers Sent:");
    for(let key in headers){
        console.log(`${key}: ${headers[key]}`);
    }
    console.log();
    res.end(responseBody);
});
server.listen(3000,()=>{
    console.log("Server running");
});