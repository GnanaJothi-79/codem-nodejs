const http=require('http');
const fs=require('fs');
const path=require('path');
const filePath='inputfile.txt';
const server=http.createServer((req,res)=>{
    if (req.url==='/readfile'){
        fs.readFile(filePath,'utf-8',(err,data)=>{
            if(err){
                res.writeHead(500);
                return res.end("Error reading file");
            }
            res.writeHead(200,{'Content-Type':'text/plain'});
            res.end(data);
        });
    }
    else if(req.url==='/streamfile'){
        res.writeHead(200,{'Content-Type':'text/plain'});
        const readStream=fs.createReadStream(filePath,'utf-8');
        readStream.pipe(res);
        readStream.on('error',(err)=>{
            res.writeHead(500);
            res.end("Error streaming file");
        });
    }
    else {
        res.writeHead(200,{'Content-Type':'text/plain'});
        res.end("visit /readfile or /streamfile");
    }
});
server.listen(3000,()=>{
    console.log("Server running");
});