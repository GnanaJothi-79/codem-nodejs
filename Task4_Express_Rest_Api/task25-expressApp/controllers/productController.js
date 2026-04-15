let products=[
    {id:101,name:"Laptop",price:50000},
    {id:102,name:"Mobile",price:20000}
];
const getProducts=(req,res)=>{
    res.json({success:true,data:products});
};
const addProduct=(req,res)=>{
    const newProduct={id:Date.now(),...req.body};
    products.push(newProduct);
    res.status(201).json({
        success:true,
        message:"Product added",
        data:newProduct
    });
};
module.exports={getProducts,addProduct};