const express=require('express');
const router=express.Router();
router.use((req,res,next)=>{
    const startTime=Date.now();
    res.on('finish',()=>{
        const duration=Date.now()-startTime;
        console.log(`${req.method} ${req.originalUrl}- ${res.statusCode} (${duration}ms)`);
    });
    next();
});
const products=[
    {id:101,name:"Laptop",price:50000},
    {id:102,name:"Mobile",price:20000},
    {id:103,name:"Tablet",price:15000},
    {id:104,name:"Headphones",price:2000},
    {id:105,name:"Keyboard",price:1000}
];
router.get('/',(req,res)=>{
    res.status(200).json({
        message:"Products fetched successfully",
        total:products.length,
        data:products
    });
});
router.get('/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const product=products.find(p =>p.id===id);
    if(!product){
        return res.status(404).json({message:"Product not found"});
    }
    res.status(200).json(product);
});
module.exports=router;