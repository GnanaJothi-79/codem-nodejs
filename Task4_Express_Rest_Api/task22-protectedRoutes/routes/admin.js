const express=require('express');
const router=express.Router();
const authMiddleware=require('../middleware/auth');
router.use(authMiddleware);
router.get('/',(req,res)=>{
    console.log("Admin Route Accessed");
    res.status(200).json({
        message:"Welcome Admin",
        timestamp:new Date().toISOString()
    });
});
module.exports=router;