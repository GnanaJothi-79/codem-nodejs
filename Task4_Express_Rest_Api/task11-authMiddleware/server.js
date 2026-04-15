const express=require('express');
const app=express();
const PORT=3000;
const VALID_TOKEN="12345ABC";
const authMiddleware=(req,res,next)=>{
    const token=req.headers['authorization'];
    console.log(`Auth Attempt -> URL: ${req.url}, Token: ${token}`);
    if(!token){
        return res.status(401).json({
            message:"Unauthorized access - token missing"
        });
    }
    if(token!==VALID_TOKEN){
        return res.status(403).json({
            message:"Forbidden - invalid token"
        });
    }
    next();
};
app.get('/',(req,res)=>{
    res.status(200).json({
        message:"Public Home Route - No Auth Required"
    });
});
app.get('/dashboard',authMiddleware,(req,res)=>{
    res.status(200).json({
        message:"Welcome to Dashboard",
        status:"Authorized Access Granted"
    });
});
app.get('/about',(req,res)=>{
    res.status(200).json({
        message:"Public About Page"
    });
});
app.use((req,res)=>{
    res.status(404).json({
        error:"Route not found"
    });
});
app.listen(PORT,()=>{console.log(`Server running`)});