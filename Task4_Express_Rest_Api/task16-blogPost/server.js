const express=require('express');
const app=express();
const PORT=3000;
app.use(express.json());
let posts=[
    {id:1,title:"Express Basics",content:"Intro to Express",author:"Sai"},
    {id:2,title:"Node.js Guide",content:"Learn Node step by step",author:"Arun"}
];
const validatePost=(post)=>{
    return post.title&&post.content&&post.author;
};
app.get('/posts',(req,res)=>{
    console.log("GET /posts");
    res.status(200).json({
        totalPosts:posts.length,
        posts
    });
});
app.post('/posts',(req,res)=>{
    console.log("POST /posts");
    const newPost=req.body;
    if(!validatePost(newPost)){
        return res.status(400).json({message:"Invalid post data "});
    }
    const newId=posts.length?Math.max(...posts.map(p =>p.id))+1:1;
    newPost.id=newId;
    posts.push(newPost);
    res.status(201).json({
        message:"Post created successfully",
        post: newPost
    });
});
app.put('/posts/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    console.log(`PUT /posts/${id}`);
    const updatedData=req.body;
    const post=posts.find(p =>p.id===id);
    if(!post){
        return res.status(404).json({message:"Post not found"});
    }
    if(!validatePost(updatedData)){
        return res.status(400).json({ message:"Invalid post data"});
    }
    post.title=updatedData.title;
    post.content=updatedData.content;
    post.author=updatedData.author;
    res.status(200).json({
        message:"Post updated successfully",
        post
    });
});
app.delete('/posts/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    console.log(`DELETE /posts/${id}`);
    const index=posts.findIndex(p =>p.id===id);
    if(index===-1) {
        return res.status(404).json({message: "Post not found"});
    }
    const deleted=posts.splice(index,1);
    res.status(200).json({
        message:"Post deleted successfully",
        post: deleted[0]
    });
});
app.use((req,res)=>{
    res.status(404).json({error:"Route not found"});
});
app.listen(PORT,()=>console.log(`Server running`));