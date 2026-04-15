const express=require('express');
const app=express();
const PORT=3000;
app.use(express.json());
let products=[
    {id:101,name:"Laptop",price:50000,category:"Electronics"},
    {id:102,name:"Phone",price:20000,category:"Electronics"},
    {id:103,name:"Shoes",price:3000,category:"Fashion"}
];
const validateProduct=(product)=>{
    return (product.name&&typeof product.price==="number"&&product.category );
};
app.get('/products',(req,res)=>{
    console.log("GET /products");
    res.status(200).json({
        total:products.length,
        products
    });
});
app.post('/products',(req,res)=>{
    console.log("POST /products");
    const newProduct=req.body;
    if(!validateProduct(newProduct)){
        return res.status(400).json({message: "Invalid product data"});
    }
    const newId=products.length?Math.max(...products.map(p =>p.id))+1:101;
    newProduct.id=newId;
    products.push(newProduct);
    res.status(201).json({
        message:"Product created successfully",
        product:newProduct
    });
});
app.put('/products/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    console.log(`PUT /products/${id}`);
    const updatedData=req.body;
    const product=products.find(p =>p.id===id);
    if(!product){
        return res.status(404).json({
            message:"Product not found"
        });
    }
    if(!validateProduct(updatedData)){
        return res.status(400).json({
            message:"Invalid product data"
        });
    }
    product.name=updatedData.name;
    product.price=updatedData.price;
    product.category=updatedData.category;
    res.status(200).json({
        message:"Product updated successfully",
        product
    });
});
app.delete('/products/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    console.log(`DELETE /products/${id}`);
    const index=products.findIndex(p =>p.id===id);
    if(index===-1){
        return res.status(404).json({message:"Product not found"});
    }
    const deleted=products.splice(index,1);
    res.status(200).json({
        message:"Product deleted successfully",
        product:deleted[0]
    });
});
app.use((req,res)=>{
    res.status(404).json({error:"Route not found"});
});
app.listen(PORT,()=>console.log(`Server running`));