const http=require("http");
function getSales(){
  return new Promise(res=>setTimeout(()=>res(85000),300));
}
function getExpenses(){
  return new Promise(res=>setTimeout(()=>res(32000),200));
}
function getRefunds(){
  return new Promise(res=>setTimeout(()=>res(4500),250));
}
function calcProfit(data){
  return new Promise(res=>{
    setTimeout(()=>{
      const profit=data.sales-data.expenses-data.refunds;
      res(profit);
    }, 200);
  });
}
function calcTax(profit){
  return new Promise(res=>{
    setTimeout(()=>{
      res(Math.floor(profit*0.18));
    }, 200);
  });
}
function formatReport(data){
  return new Promise(res=>{
    setTimeout(()=>{
      res({
        sales: data.sales,
        expenses: data.expenses,
        profit: data.profit,
        tax: data.tax,
        netAfterTax: data.profit-data.tax
      });
    }, 150);
  });
}
http.createServer(async (req,res)=>{
  if (req.method==="GET"&& req.url==="/aggregate"){
    console.time("totalTime");
    const start=Date.now();
    const [sales,expenses,refunds]=await Promise.all([
      getSales(),
      getExpenses(),
      getRefunds()
    ]);
    const profit=await calcProfit({sales,expenses,refunds});
    const [tax,report]=await Promise.all([
      calcTax(profit),
      formatReport({ sales, expenses, profit })
    ]);
    const end=Date.now();
    console.timeEnd("totalTime");
    const response={
      ...report,
      tax,
      netAfterTax: profit-tax,
      timeTaken:`${end-start}ms`
    };
    res.writeHead(200,{"Content-Type": "application/json" });
    res.end(JSON.stringify(response));
  } else{
    res.writeHead(404);
    res.end("Not Found");
  }
}).listen(3000,()=>console.log("Server running"));