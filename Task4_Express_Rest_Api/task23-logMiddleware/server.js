const express=require('express');
const app=express();
const productRoutes=require('./routes/products');
const PORT=3000;
app.use(express.json());
app.use('/products',productRoutes);
app.get('/',(req,res)=>{
    res.json({message:"Home route (no router logging)"});
});
app.use((req,res)=>{
    res.status(404).json({error:"Route not found"});
});
app.listen(PORT,()=>console.log(`Server running`));