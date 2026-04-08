const http=require('http');
const url=require('url');
const server=http.createServer((req,res)=>{
    if (req.url.startsWith('/search')){
        const parsedUrl=url.parse(req.url,true);
        const query=parsedUrl.query;
        if (Object.keys(query).length===0){
            res.writeHead(400,{'Content-Type':'text/plain'});
            return res.end("No query params found");
        }
        console.log("Query received:");
        for(let key in query){
            console.log(`${key}=${query[key]}`);
        }
        console.log();
        res.writeHead(200,{'Content-Type':'application/json'});
        res.end(JSON.stringify(query));
    }else{
        res.writeHead(404,{'Content-Type':'text/plain'});
        res.end("Route not found");
    }
});
server.listen(3000,()=>{
    console.log("Server running");
});