const express=require('express');
const app=express();
const logger=require('./middleware/logger');
const userRoutes=require('./routes/userRoutes');
const PORT=3000;
app.use(express.json());
app.use(logger);
app.use('/users',userRoutes);
app.get('/',(req,res)=>{
    res.json({message:"Application running successfully"});
});
app.use((req,res)=>{
    res.status(404).json({error:"Route not found"});
});
app.listen(PORT,()=>console.log(`Server running`));