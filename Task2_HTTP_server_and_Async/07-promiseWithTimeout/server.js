function createPromise(name,delay){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve(name);
    },delay);
  });
}
function withTimeout(promise,ms,name) {
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{
      reject(`${name} timed out`);
    }, ms);
    promise.then((res)=>{
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}
const promises=[
  withTimeout(createPromise("fetch1",400),1000,"fetch1"),
  withTimeout(createPromise("fetch2",1200),1000,"fetch2"),
  withTimeout(createPromise("fetch3",800),1000,"fetch3"),
  withTimeout(createPromise("fetch4",2500),1000,"fetch4"),
  withTimeout(createPromise("fetch5",600),1000,"fetch5"),
];
Promise.allSettled(promises).then((results)=>{
  const fulfilled=[];
  const timedOut=[];
  results.forEach((result,index)=>{
    const name=`fetch${index+1}`;
    if(result.status==="fulfilled"){
      fulfilled.push(result.value);
    }else{
      timedOut.push(name);
    }
  });
  console.log("Fulfilled:",fulfilled.join(", "));
  console.log("Timed out:",timedOut.join(", "));
});