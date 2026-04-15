const express=require('express');
const router=express.Router();
const users=[
    {id:1,name:"Sai"},
    {id:2,name:"Arun"}
];
router.get('/',(req,res)=>{
    console.log("Users API called");
    res.status(200).json({
        message:"Users API working",
        data:users
    });
});
module.exports=router;