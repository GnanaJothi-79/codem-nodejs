function createTask(id,time){
  return ()=>new Promise((resolve)=>{
      console.log(`Task ${id} started`);
      setTimeout(()=>{
        console.log(`Task ${id} done—${time}ms`);
        resolve();
      },time);
    });
}
const tasks=Array.from({length:7}, (_,i)=>
  createTask(i+1,Math.floor(Math.random()*1000)+500)
);
async function limitConcurrency(tasks,limit){
  let index=0;
  async function worker(){
    while(index<tasks.length){
      const current=index++;
      await tasks[current]();
    }
  }
  const workers=Array.from({length:limit},worker);
  await Promise.all(workers);
}
async function runSequential(tasks){
  for(let task of tasks){
    await task();
  }
}
(async ()=>{
  console.time("concurrent");
  await limitConcurrency(tasks,3);
  console.timeEnd("concurrent");
  console.log("\nSequential Run \n");
  console.time("sequential");
  await runSequential(tasks);
  console.timeEnd("sequential");
})();