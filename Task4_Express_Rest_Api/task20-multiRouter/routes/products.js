const express=require('express');
const router=express.Router();
const products=[
    {id:101,name:"Laptop"},
    {id:102,name:"Phone"}
];
router.get('/',(req,res)=>{
    console.log("Products API called");
    res.status(200).json({
        message:"Products API working",
        data:products
    });
});
module.exports=router;