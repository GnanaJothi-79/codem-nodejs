const express=require('express');
const app=express();
const adminRoutes=require('./routes/admin');
const userRoutes=require('./routes/users');
const PORT=3000;
app.use(express.json());
app.use('/api/users',userRoutes);
app.use('/admin',adminRoutes);
app.get('/',(req,res)=>{
    res.json({message:"Server running"});
});
app.use((req,res)=>{
    res.status(404).json({error:"Route not found"});
});
app.listen(PORT,()=>console.log(`Server running`));