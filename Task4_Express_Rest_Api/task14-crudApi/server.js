const express=require('express');
const app=express();
const PORT=3000;
app.use(express.json());
let users=[
    {id:1,username:"sai",email:"sai@mail.com",role:"student"},
    {id:2,username:"arun",email:"arun@mail.com",role:"developer"}
];
const validateUser=(user)=>{
    return user.username&&user.email&&user.role;
};
app.get('/users',(req,res)=>{
    console.log("GET /users");
    res.status(200).json(users);
});
app.post('/users',(req,res)=>{
    console.log("POST /users");
    const newUser=req.body;
    if(!validateUser(newUser)){
        return res.status(400).json({
            message:"Invalid user data. Required: username, email, role"
        });
    }
    newUser.id=users.length?users[users.length-1].id+1:1;
    users.push(newUser);
    res.status(201).json({
        message:"User created successfully",
        user:newUser
    });
});
app.put('/users/:id',(req,res)=>{
    console.log(`PUT /users/${req.params.id}`);
    const id=parseInt(req.params.id);
    const updatedData=req.body;
    const user=users.find(u =>u.id===id);
    if(!user){
        return res.status(404).json({
            message:"User not found"
        });
    }
    if(!validateUser(updatedData)){
        return res.status(400).json({
            message:"Invalid user data"
        });
    }
    user.username=updatedData.username;
    user.email=updatedData.email;
    user.role=updatedData.role;
    res.status(200).json({
        message:"User updated successfully",
        user
    });
});
app.delete('/users/:id',(req,res)=>{
    console.log(`DELETE /users/${req.params.id}`);
    const id=parseInt(req.params.id);
    const userIndex=users.findIndex(u =>u.id===id);
    if(userIndex===-1){
        return res.status(404).json({
            message:"User not found"
        });
    }
    const deletedUser=users.splice(userIndex,1);
    res.status(200).json({
        message:"User deleted successfully",
        user:deletedUser[0]
    });
});
app.use((req,res)=>{
    res.status(404).json({
        error:"Route not found"
    });
});
app.listen(PORT,()=>console.log(`Server running`));