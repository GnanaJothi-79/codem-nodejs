const http=require('http');
const ratestore={};
function logger(req,res,next){
    const time=new Date().toLocaleString();
    console.log(`[${time}] ${req.method} ${req.url}`);
    next();
}
function auth(req,res,next){
    const token=req.headers['x-auth'];
    if(token!=='secret123'){
        res.writeHead(401,{'Content-Type':'text/plain'});
        res.end('unauthorized');
        return;
    }
    console.log("Auth Passed");
    next();
}
function ratelimit(req,res,next){
    const ip=req.socket.remoteAddress;
    const now=Date.now();
    if(!ratestore[ip]){
        ratestore[ip]=[];

    }
    ratestore[ip]=ratestore[ip].filter(t=>now-t<60000);
    if(ratestore[ip].length>=5){
        res.writeHead(429,{'Content-Type':'text/plain'});
        res.end('too many requests');
        return;
    }
    ratestore[ip].push(now);
    console.log(`Rate limit: ${ratestore[ip].length}/5`);
    next();
}
function runmiddleware(req,res,middlewares){
    let i=0;
    function next(){
        if(i<middlewares.length){
            const mw=middlewares[i++];
            mw(req,res,next);
        }
    }
    next();

}
const server=http.createServer((req,res)=>{
    if(req.method==='GET'&& req.url==='/secure'){
        const middlewares=[logger,auth,ratelimit];
        runmiddleware(req,res,middlewares);
         setImmediate(()=>{
            if(!res.writableEnded){
                res.writeHead(200,{'Content-Type':'text/plain'});
                res.end('secure data');
                console.log("response sent");
            }
            
         });
    }
    else{
                res.writeHead(404);
                res.end('Not found');
    }
});
server.listen(3000,()=>{console.log("server  is running");})