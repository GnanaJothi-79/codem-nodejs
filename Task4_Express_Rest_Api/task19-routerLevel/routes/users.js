const express=require('express');
const router=express.Router();
router.get('/',(req,res)=>{
    console.log("Public Users Route");
    res.json({message:"Public user route working" });
});
module.exports=router;