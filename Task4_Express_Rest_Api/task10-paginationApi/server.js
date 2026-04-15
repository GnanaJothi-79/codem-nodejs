const express=require('express');
const app=express();
const PORT=3000;
const items=Array.from({length:20},(_, i)=>({
    id:i+1,
    name:`Item ${i+1}`
}));
app.use('/items',(req,res,next)=>{
    console.log(`Pagination Request: page=${req.query.page}, limit=${req.query.limit}`);
    next();
});
app.get('/items',(req,res)=>{
    let {page=1,limit=5}=req.query;
    page=parseInt(page);
    limit=parseInt(limit);
    if(isNaN(page)||isNaN(limit)|| page<=0|| limit<=0){
        return res.status(400).json({
            error:"Invalid page or limit value. Must be positive numbers."
        });
    }
    const totalItems=items.length;
    const totalPages=Math.ceil(totalItems/limit);
    if (page>totalPages){
        return res.status(404).json({
            error:"Page not found",
            totalPages
        });
    }
    const startIndex=(page-1)*limit;
    const endIndex=startIndex+limit;
    const paginatedItems=items.slice(startIndex,endIndex);
    res.status(200).json({
        page,
        limit,
        totalItems,
        totalPages,
        resultCount:paginatedItems.length,
        items:paginatedItems
    });
});
app.use((req,res)=>{
    res.status(404).json({
        error:"Route not found"
    });
});
app.listen(PORT,()=>{console.log(`Server running`)});