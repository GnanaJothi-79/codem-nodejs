const express=require('express');
const router=express.Router();
router.get('/',(req,res)=>{
    console.log("Public Route Accessed");
    res.status(200).json({message:"Public route accessible"});
});
module.exports=router;