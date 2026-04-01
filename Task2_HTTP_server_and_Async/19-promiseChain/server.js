function getUser(id){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve({ id,name:"Arun"});
    },500);
  });
}
function getPosts(user){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve({user,posts:["Post 1", "Post 2", "Post 3"]});
    },400);
  });
}
function formatOutput(data){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      const result=`User: ${data.user.name}\nPosts: ${data.posts.join(", ")}`;
      resolve(result);
    },200);
  });
}
getUser(1)
  .then(user=>getPosts(user))
  .then(data=>formatOutput(data))
  .then(result=>console.log(result))
  .catch(err=>console.log("Error:", err));