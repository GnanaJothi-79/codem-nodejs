const express=require('express');
const app=express();
const PORT=3000;
app.use((req,res,next)=>{
    const startTime=Date.now();
    res.on('finish',()=>{
        const timestamp=new Date().toISOString();
        const duration=Date.now()-startTime;
        console.log(
            `${req.method} ${req.url} - ${res.statusCode}| ${timestamp}| ${duration}ms`
        );
    });
    next();
});
app.get('/',(req,res)=>{
    res.status(200).json({message:"Home Route"});
});
app.get('/api/products',(req,res)=>{
    res.status(200).json([
        {id:1,name:"Laptop",price:50000},
        {id:2,name:"Mobile",price:20000}
    ]);
});
app.get('/api/users',(req,res)=>{
    res.status(200).json([
        {id:1,name:"Sai"},
        {id:2,name:"Arun"}
    ]);
});
app.use((req,res)=>{
    res.status(404).json({
        error:"Route not found"
    });
});
app.listen(PORT,()=>{
    console.log(`Server running`);
});