const authMiddleware=(req,res,next)=>{
    console.log("Auth Middleware Triggered");
    const token=req.headers['authorization'];
    if(!token){
        console.log("Unauthorized- No token");
        return res.status(401).json({message:"Unauthorized access"});
    }
    if(token!=="admin123"){
        console.log("Unauthorized- Invalid token");
        return res.status(401).json({message:"Unauthorized access"});
    }
    console.log("Authorized Admin");
    next();
};
module.exports=authMiddleware;