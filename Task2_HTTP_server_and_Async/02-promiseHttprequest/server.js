const http=require('http');
const MAX_CONCURRENT=2;
let activeReq=0;
const queue=[];
function simulateDBCall(id){
    return new Promise((resolve)=>{
        const start=Date.now();
        console.log(`Request ${id}: processing`);
        setTimeout(()=>{
            const timeTaken=Date.now()-start;
            console.log(`Request ${id}: done in ${timeTaken}ms`);
            resolve();
        }, 1000);
    });
}
function processQueue(){
    if (queue.length>0&&activeReq<MAX_CONCURRENT){
        const {req,res,id}=queue.shift();
        handleReq(req,res,id);
    }
}
async function handleReq(req,res,id){
    activeReq++;
    await simulateDBCall(id);
    res.writeHead(200,{'Content-Type': 'text/plain'});
    res.end(`Request ${id} completed\n`);
    console.log(`Request ${id} completed\n`);
    activeReq--;
    processQueue();
}
let requestId=0;
const server=http.createServer((req,res)=>{
    requestId++;
    const currentId=requestId;
    if(activeReq<MAX_CONCURRENT){
        handleReq(req,res,currentId);
    } else{
        console.log(`Request ${currentId}: queued(waiting)`);

        queue.push({ req,res,id:currentId});
    }
});
server.listen(3000,()=>{
    console.log(`Server running`);
});