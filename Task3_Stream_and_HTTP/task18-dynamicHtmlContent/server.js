const http=require('http');
const fs=require('fs').promises;
const path=require('path');
const url=require('url');
const server=http.createServer(async (req,res)=>{
    if (req.url.startsWith('/')){
        const parsedUrl=url.parse(req.url,true);
        const name=parsedUrl.query.name||"Guest";
        try{
            const filePath=path.join(__dirname,'template.html');
            let data=await fs.readFile(filePath,'utf-8');
            data=data.replace('{{username}}',name);
            res.writeHead(200,{ 'Content-Type':'text/html'});
            res.end(data);
        } catch(err){
            res.writeHead(500);
            res.end("Error loading template");
        }
    }else{
        res.writeHead(404);
        res.end("404 Not Found");
    }
});
server.listen(3000,()=>{
    console.log("Server running");
});