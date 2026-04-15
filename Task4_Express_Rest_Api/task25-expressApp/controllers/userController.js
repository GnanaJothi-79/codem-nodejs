let users=[
    {id:1,name:"Sai",age:21},
    {id:2,name:"Ram",age:22}
];
const getUsers=(req,res)=>{
    res.json({success:true,data:users});
};
const addUser=(req,res)=>{
    const newUser={id:Date.now(),...req.body};
    users.push(newUser);
    res.status(201).json({
        success:true,
        message:"User created",
        data:newUser
    });
};
module.exports={getUsers,addUser};