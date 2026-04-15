const express=require('express');
const app=express();
const PORT=3000;
app.use((req,res,next)=>{
    console.log(`Route Accessed: ${req.method} ${req.url}`);
    next();
});
const createRes=(routeName,message)=>{
    return {
        route:routeName,
        message:message,
        timestamp:new Date().toISOString()
    };
};
app.get('/home',(req,res)=>{
    res.status(200).json(
        createRes("home", "Welcome to Home Page")
    );
});
app.get('/about',(req,res)=>{
    res.status(200).json(
        createRes("about", "Welcome to About Page")
    );
});
app.get('/contact',(req,res)=>{
    res.status(200).json(createRes("contact", "Welcome to Contact Page"));
});
app.use((req,res)=>{
    res.status(404).json({
        error:"Route not found",
        status:404,
        timestamp:new Date().toISOString()
    });
});
app.listen(PORT,()=>{
    console.log(`Server running `);
});