const validateUser=(req,res,next)=>{
    const {name,age}=req.body;
    if(!name||!age){
        return res.status(400).json({
            success:false,
            message:"Name and Age required"
        });
    }
    next();
};
const validateProduct=(req,res,next)=>{
    const {name,price}=req.body;
    if(!name||typeof price!=="number"){
        return res.status(400).json({
            success:false,
            message:"Valid name and numeric price required"
        });
    }
    next();
};
module.exports={validateUser,validateProduct};