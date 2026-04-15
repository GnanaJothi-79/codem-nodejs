const express=require('express');
const router=express.Router();
const orders=[
    {id:1001,product:"Laptop"},
    {id:1002,product:"Phone"}
];
router.get('/',(req,res)=>{
    console.log("Orders API called");
    res.status(200).json({
        message:"Orders API working",
        data:orders
    });
});
module.exports=router;