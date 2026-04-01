const fs=require("fs").promises;
function fetchRemoteData(){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      const data=[
        {id:1,value:"A"},
        {id:2,value:"B"}
      ];
      console.log(`Remote fetched: ${data.length} records`);
      resolve(data);
    },600);
  });
}
function fetchLocalData(){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      const data=[
        { id:2,value:"Old_B"},
        { id:3,value:"C"}
      ];
      console.log(`local fetched: ${data.length} records`);
      resolve(data);
    },400);
  });
}
function syncData(remote,local){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      const map=new Map();
      local.forEach(item=>map.set(item.id,item));
      let conflicts=0;
      remote.forEach(item=>{
        if(map.has(item.id)) conflicts++;
        map.set(item.id,item);
      });
      const result=Array.from(map.values());
      console.log(`Synced: ${result.length} records (${conflicts} conflict resolved)`);
      resolve(result);
    }, 300);
  });
}
function saveResult(data){
  return new Promise(async (resolve)=>{
    setTimeout(async ()=>{
      await fs.writeFile("sync.json",JSON.stringify(data,null,2));
      console.log("Saved to sync.json");
      resolve();
    }, 200);
  });
}
async function runPipeline(){
  const [remote,local]=await Promise.all([
    fetchRemoteData(),
    fetchLocalData()
  ]);
  const synced=await syncData(remote,local);
  await saveResult(synced);
}
runPipeline();