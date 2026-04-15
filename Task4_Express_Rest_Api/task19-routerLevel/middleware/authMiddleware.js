const authMiddleware=(req,res,next)=>{
    console.log("Auth Middleware Triggered");
    const token=req.headers['authorization'];
    if(!token){
        console.log("No token provided");
        return res.status(401).json({ message:"Unauthorized access - No token"});
    }
    if(token!=="admin123"){
        console.log("Invalid token");
        return res.status(403).json({message:"Forbidden - Invalid token"});
    }
    console.log("Access granted");
    next(); 
};
module.exports=authMiddleware;