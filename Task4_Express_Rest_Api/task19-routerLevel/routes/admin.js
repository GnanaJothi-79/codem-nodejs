const express=require('express');
const router=express.Router();
const authMiddleware=require('../middleware/authMiddleware');
router.use(authMiddleware);
router.get('/dashboard',(req,res)=>{
    console.log("Admin Dashboard Accessed");
    res.status(200).json({
        message:"Access granted to admin dashboard",
        timestamp:new Date().toISOString()
    });
});
module.exports=router;