const auth=(req,res,next)=>{
    const token=req.headers['authorization'];
    if(!token||token!=="12345"){
        console.log("Unauthorized access");
        return res.status(401).json({
            success:false,
            message:"Unauthorized"
        });
    }
    next();
};
module.exports=auth;