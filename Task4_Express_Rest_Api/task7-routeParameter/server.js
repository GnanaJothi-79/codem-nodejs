const express=require('express');
const app=express();
const PORT=3000;
const products=[
    {id:101,name:"Laptop",price:50000,category:"Electronics"},
    {id:102,name:"Shirt",price:1500,category:"Clothing"},
    {id:103,name:"Mobile",price:20000,category:"Electronics"},
    {id:104,name:"Book",price:500,category:"Education"},
    {id:105,name:"Watch",price:3000,category:"Accessories"}
];
app.use('/products/:id',(req,res,next)=>{
    console.log(`Requested Product ID: ${req.params.id}`);
    next();
});
app.get('/products/:id',(req,res)=>{
    const idParam=req.params.id;
    if(isNaN(idParam)){
        return res.status(400).json({error:"Invalid product ID format. ID must be a number."});
    }
    const id=parseInt(idParam);
    const product=products.find(p =>p.id===id);
    if(!product){
        return res.status(404).json({
            error:"Product not found",
            requestedId:id,
            timestamp:new Date().toISOString()
        });
    }
    res.status(200).json({
        ...product,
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
})
