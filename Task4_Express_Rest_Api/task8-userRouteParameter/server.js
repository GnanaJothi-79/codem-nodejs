const express=require('express');
const app=express();
const PORT=3000;
const users=[
    {username:"jothi",email:"jothi@mail.com",role:"student"},
    {username:"arun",email:"arun@mail.com",role:"developer"},
    {username:"meena",email:"meena@mail.com",role:"designer"},
    {username:"kiran",email:"kiran@mail.com",role:"tester"}
];
app.use('/users/:username',(req,res,next)=>{
    console.log(`Requested Username: ${req.params.username}`);
    next();
});
app.get('/users/:username',(req,res)=>{
    const username=req.params.username.toLowerCase();
    const user=users.find(u=>u.username.toLowerCase()===username);
    if(!user){
        return res.status(404).json({
            error:"User not found",
            requestedUsername:req.params.username,
            timestamp:new Date().toISOString()
        });
    }
    res.status(200).json({
        ...user,
        timestamp:new Date().toISOString()
    });
});
app.use((req,res)=>{
    res.status(404).json({
        error:"Route not found"
    });
});

app.listen(PORT,()=>{
    console.log(`Server running`);
});