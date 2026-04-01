const fs=require("fs");
function fetchUserData(id){
  return new Promise((resolve,reject)=>{
    console.log(`Fetching user ${id}...`);
    setTimeout(()=>{
      if(id>10){
        reject("User not found");
      }else{
        resolve({id,
          name:"jothi",
          email:"jothi@mail.com",
        });
      }
    }, 400);
  });
}
function validateUser(user){
  return new Promise((resolve,reject)=>{
    console.log("Validating email...");
    setTimeout(()=>{
      if(!user.email.includes("@")){
        reject("Invalid email");
      } else {
        resolve(user);
      }
    }, 200);
  });
}
function enrichUser(user){
  return new Promise((resolve)=>{
    console.log("Enriching user data...");
    setTimeout(()=>{
      resolve({
        ...user,
        role: "admin",
        joinedAt: new Date().toISOString(),
      });
    }, 300);
  });
}
function saveUser(user){
  return new Promise((resolve,reject)=>{
    console.log("Saving to users.json...");
    setTimeout(()=>{
      fs.writeFile("users.json",JSON.stringify(user,null,2),(err)=>{
        if(err) reject("Save failed");
        else resolve(user);
      });
    }, 200);
  });
}
async function saveWithRetry(user,retries=1){
  try{
    return await saveUser(user);
  }catch(err){
    if(retries>0){
      console.log("Retrying save...");
      return saveWithRetry(user,retries-1);
    } else {
      throw err;
    }
  }
}
async function runPipeline(id){
  try{
    let user=await fetchUserData(id);
    try{
      user=await validateUser(user);
    }catch(err){
      console.log("Validation failed. Using default user...");
      user={ id:user.id,
        name:"Default",
        email:"default@mail.com",
      };
    }
    user=await enrichUser(user);
    user=await saveWithRetry(user);
    console.log("Done:",{
      id: user.id,
      name: user.name,
      role: user.role,
    });
  }catch(err){
    console.log("Error:",err);
  }
}
runPipeline(5);