const getUsers=(req,res)=>{
    console.log("Controller Executed");
    res.status(200).json({message:"Users fetched successfully"});
};
module.exports={getUsers};