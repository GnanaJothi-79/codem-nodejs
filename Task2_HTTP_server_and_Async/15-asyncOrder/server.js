const http=require("http");
function validateOrder(order){
  return new Promise((res,rej)=>{
    setTimeout(()=>{
      if(!order.item ||!order.qty||!order.userId) {
        rej({status: 400,msg: "Invalid order"});
      } else res(order);
    }, 200);
  });
}
function checkInventory(order){
  return new Promise((res,rej)=>{
    setTimeout(()=>{
      order.qty>5?rej({status:409,msg:"No stock"}):res(true);
    },200);
  });
}
function chargePayment(order){
  return new Promise((res,rej)=>{
    setTimeout(()=>{
      order.userId==="fail"?rej({status:402,msg:"Payment failed"}):res(true);
    }, 200);
  });
}
function createShipment(){
  return new Promise((res)=>{
    setTimeout(()=>res("TRK-1234"),200);
  });
}
function sendConfirmation(){
  return new Promise((res)=>{
    setTimeout(()=>res(true),200);
  });
}
http.createServer((req,res)=>{
  if(req.method==="POST"&&req.url==="/orders") {
    let body="";
    req.on("data",chunk=>body+=chunk);
    req.on("end",async ()=>{
      try{
        const order=JSON.parse(body);
        await validateOrder(order);
        await Promise.all([checkInventory(order),chargePayment(order)]);
        const [trackingId,emailSent]=await Promise.all([
          createShipment(),
          sendConfirmation()
        ]);
        const result={
          orderId:"ORD-1001",
          status:"confirmed",
          trackingId,
          emailSent
        };
        res.writeHead(201,{"Content-Type": "application/json" });
        res.end(JSON.stringify(result));
      } catch(err){
        res.writeHead(err.status||500);
        res.end(JSON.stringify({error:err.msg }));
      }
    });
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
}).listen(3000, () => console.log("Server running"));