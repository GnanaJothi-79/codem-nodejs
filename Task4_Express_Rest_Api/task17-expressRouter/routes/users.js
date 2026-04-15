const express=require('express');
const router=express.Router();
let users=[
    {id:1,username:"sai",email:"sai@mail.com",role:"student"},
    {id:2,username:"arun",email:"arun@mail.com",role:"developer"}
];
const validateUser=(user)=>{
    return user.username&&user.email&&user.role;
};
router.get('/',(req,res)=>{
    console.log("GET /api/users");
    res.status(200).json({
        message:"User routes working",
        users
    });
});
router.post('/',(req,res)=>{
    console.log("POST /api/users");
    const newUser=req.body;
    if(!validateUser(newUser)){
        return res.status(400).json({message:"Invalid user data"});
    }
    const newId=users.length ?users[users.length-1].id+1:1;
    newUser.id=newId;
    users.push(newUser);
    res.status(201).json({
        message:"User created successfully",
        user:newUser
    });
});
router.put('/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    console.log(`PUT /api/users/${id}`);
    const user=users.find(u=>u.id===id);
    if(!user){
        return res.status(404).json({ message: "User not found"});
    }
    const updatedData=req.body;
    if(!validateUser(updatedData)){
        return res.status(400).json({message:"Invalid user data"});
    }
    user.username=updatedData.username;
    user.email=updatedData.email;
    user.role=updatedData.role;
    res.status(200).json({
        message:"User updated successfully",
        user
    });
});
router.delete('/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    console.log(`DELETE /api/users/${id}`);
    const index=users.findIndex(u =>u.id===id);
    if(index===-1){
        return res.status(404).json({message: "User not found"});
    }
    const deleted=users.splice(index,1);
    res.status(200).json({
        message:"User deleted successfully",
        user:deleted[0]
    });
});
module.exports=router;