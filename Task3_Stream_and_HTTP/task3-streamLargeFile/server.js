const http=require('http');
const fs=require('fs');
const path=require('path');
const server=http.createServer((req,res)=>{
    if (req.url==='/stream'){
        res.writeHead(200,{'Content-Type':'text/plain'});
        const readStream=fs.createReadStream(path.join(__dirname,'bigfile.txt'),'utf-8');
        readStream.pipe(res);
        readStream.on('error',(err)=>{
            res.writeHead(500);
            res.end("Error reading file");
        });
    } else{
        res.writeHead(200,{'Content-Type':'text/plain'});
        res.end("Go to /stream to view the file");
    }
});
server.listen(3000, () => {
    console.log("Server running");
});