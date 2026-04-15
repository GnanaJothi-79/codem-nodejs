const express=require('express');
const app=express();
const PORT=3000;
const products=[
    {id:101,name:"Laptop",category:"electronics",price:50000},
    {id:102,name:"Mobile",category:"electronics",price:20000},
    {id:103,name:"Shirt",category:"fashion",price:1500},
    {id:104,name:"Watch",category:"accessories",price:3000},
    {id:105,name:"Headphones",category:"electronics",price:2500}
];
app.use('/search',(req,res,next)=>{
    console.log(`Search Query:`,req.query);
    next();
});
app.get('/search',(req,res)=>{
    const {name,category}=req.query;
    let filteredProducts=products;
    if (!name&& !category){
        return res.status(400).json({
            error:"Please provide at least one query parameter (name or category)"
        });
    }
    if(name){
        filteredProducts=filteredProducts.filter(p=>p.name.toLowerCase().includes(name.toLowerCase()));
    }
    if(category){
        filteredProducts=filteredProducts.filter(p=>p.category.toLowerCase() === category.toLowerCase());
    }
    res.status(200).json({
        resultCount:filteredProducts.length,
        products:filteredProducts
    });
});
app.use((req, res)=>{
    res.status(404).json({
        error:"Route not found"
    });
});
app.listen(PORT,()=>{ console.log(`Server running`)});