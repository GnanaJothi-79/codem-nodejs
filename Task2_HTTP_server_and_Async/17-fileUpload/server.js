const http=require("http");
const fs=require("fs");
function receiveChunks(req){
  return new Promise((resolve)=>{
    let data=[];
    req.on("data",chunk=>data.push(chunk));
    req.on("end",()=>resolve(Buffer.concat(data)));
  });
}
function validateFile(buffer){
  return new Promise((res,rej)=>{
    if (buffer.length>1024*1024) {
      rej({ status: 413,msg:"File too large" });
    } else res(buffer);
  });
}
function scanFile(buffer){
  return new Promise((res)=>{
    setTimeout(()=>res(true),500);
  });
}
function saveFile(buffer){
  return new Promise((res,rej)=>{
    const filename="photo.png";
    fs.writeFile(filename, buffer,(err)=>{
      if (err) rej({ status: 500,msg:"Save failed" });
      else res(filename);
    });
  });
}
function generateThumbnail(filename){
  return new Promise((res)=>{
    setTimeout(()=>{
      res("thumb_"+filename);
    }, 200);
  });
}
http.createServer(async (req,res)=>{
  if(req.method==="POST"&&req.url==="/upload") {
    try{
      const buffer=await receiveChunks(req);
      await validateFile(buffer);
      await scanFile(buffer);
      const [filename,thumbnail]=await Promise.all([
        saveFile(buffer),
        generateThumbnail("photo.jpg")
      ]);
      const response={
        success:true,
        filename,
        size:`${Math.floor(buffer.length/1024)}KB`,
        thumbnail
      };
      res.writeHead(200,{"Content-Type":"application/json" });
      res.end(JSON.stringify(response));
    } catch(err){
      res.writeHead(err.status||500);
      res.end(JSON.stringify({ error: err.msg }));
    }
  }else{
    res.writeHead(404);
    res.end("Not Found");
  }
}).listen(3000,()=>console.log("Server running"));