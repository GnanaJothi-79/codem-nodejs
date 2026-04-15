const express=require('express');
const app=express();
const PORT=3000;
app.use(express.json());
app.get('/',(req,res)=>{
    res.status(200).json({ message: "Server is running" });
});
app.get('/error',(req,res,next)=>{
    const err=new Error("Something went wrong");
    err.statusCode=500;
    next(err); 
});
app.get('/crash',(req,res,next)=>{
    try{
        let result=undefinedVariable+10; 
        res.json({result});
    }catch(error){
        next(error);
    }
});
app.use((req,res,next)=>{
    const err=new Error("Route not found");
    err.statusCode=404;
    next(err);
});
app.use((err,req,res,next)=>{
    const statusCode=err.statusCode||500;
    const message=err.message|| "Internal Server Error";
    console.error(`Error: ${message}`);
    res.status(statusCode).json({
        success:false,
        error:message,
        statusCode:statusCode,
        timestamp:new Date().toISOString()
    });
});
app.listen(PORT,()=>{console.log(`Server running`)});