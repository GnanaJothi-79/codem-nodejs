const express=require('express');
const app=express();
const userRoutes=require('./routes/users');
const productRoutes=require('./routes/products');
const orderRoutes=require('./routes/orders');
const PORT=3000;
app.use(express.json());
app.use('/api/users',userRoutes);
app.use('/api/products',productRoutes);
app.use('/api/orders',orderRoutes);
app.get('/',(req,res)=>{
    res.json({message:"Multi Router App Running"});
});
app.use((req,res)=>{
    res.status(404).json({error:"Route not found"});
});
app.listen(PORT,()=>{
    console.log(`Server running`);
});