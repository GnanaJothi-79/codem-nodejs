const express=require('express');
const app=express();
const PORT=3000;
app.use(express.json());
const validateFields=(requiredFields)=>{
    return (req,res,next)=>{
         console.log("BODY:", req.body);
        const missingFields=[];
        requiredFields.forEach(field=>{
            if(!req.body[field]){
                missingFields.push(field);
            }
        });
        if(missingFields.length>0){
            console.log(`Validation Failed: Missing -> ${missingFields.join(', ')}`);
            return res.status(400).json({
                success:false,
                message:"Validation Error",
                missingFields
            });
        }
        next(); 
    };
};
app.post('/users',validateFields(['username','email','role']),(req,res)=>{
        res.status(201).json({
            success:true,
            message:"User created successfully",
            data:req.body
        });
    }
);
app.post('/products',validateFields(['name','price','category']),(req,res)=>{
        res.status(201).json({
            success:true,
            message:"Product created successfully",
            data:req.body
        });
    }
);
app.use((req,res)=>{
    res.status(404).json({
        error:"Route not found"
    });
});
app.listen(PORT,()=>{console.log(`Server running`)});