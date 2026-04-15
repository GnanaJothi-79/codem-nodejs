const express=require('express');
const app=express();
const orderRoutes=require('./routes/orders');
const PORT=3000;
app.use(express.json());
app.use('/api/orders',orderRoutes);
app.get('/',(req,res)=>{
    res.json({ message:"Order API Running" });
});
app.use((req,res)=>{
    res.status(404).json({ error:"Route not found"});
});
app.listen(PORT,()=>{console.log(`Server running`)});