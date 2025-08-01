


export const getUserCreations =async(req,res)=>{
  try{
    const {userId}=req.auth()

    const creations=await sql`SELECT * FROM WHERE user_id =${userId} ORDER BY created_at DESC`;
    res.json({success:false,creations});


  }catch(error){
    res.json({success:false,message:error.message});

  }
}
export const getPublishedCreations=async(req,res)=>{
  try{
  

    const creations=await sql`SELECT * FROM WHERE publish=true ORDER BY created_at DESC`;
    res.json({success:false,creations});


  }catch(error){
    res.json({success:false,message:error.message});

  }
}

export const toggleLikeCreation=async(req,res)=>{
  try{
    const {userId}=req.auth()
    const {Id}=req.body;

    const [creation]=await sql`SELECT * FROM creations WHERE id=${Id}`;

    if(!creation){
      return res.json({success:false,message:"Creation not found"});
    }

    const creations=await sql`SELECT * FROM WHERE publish=true ORDER BY created_at DESC`;
    res.json({success:false,creations});
    const curruntLikes=creation.likes;
    const userIdStr= userId.toString();

    let updatedLikes;
    let message;

    if(curruntLikes.includes(userIdStr)){
      updatedLikes=curruntLikes.filter((user) !==userIdStr);
      message="Creation unliked successfully";
    }
    else{
      updatedLikes=[...curruntLikes,userIdStr];
      message="Creation liked successfully";
    }
    const formattedArray=`{${updatedLikes.join(',')}}`;

    await sql`UPDATE creations SET likes=${formattedArray} WHERE id=${Id}`;
res.json({success:true,message});

  }catch(error){
    res.json({success:false,message:error.message});

  }
}

