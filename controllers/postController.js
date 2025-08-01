const userModel = require('../models/userModel')
const postModel = require('../models/postModel')
// const cloudinary = require("../utils/cloudinary");
// const fs = require("fs/promises")

const createPost = async (req, res)=>{
    const userId = req.userId;
    const body = req.body;
    // const file = req.files;
    // console.log(body)
     try{
    //     //upload to the cloudinary
    //     const previewPixRes = await cloudinary.uploader.upload(
    //         file["previewPix"][0].path
    //     )
    //     const detailPixRes = await cloudinary.uploader.upload(
    //         file["detailPix"][0].path
    //     );

    //     //append the uploaded field to the body
    //     body['previewPix'] = previewPixRes.secure_url;
    //     body['detailPix'] = detailPixRes.secure_url;

    //     console.log(previewPixRes.secure_url)
    //     console.log(detailPixRes.secure_url)

        //create a post
        const newPost = new postModel({creator: userId, ...body})
        const savedPost = await newPost.save()

        //add post ID to user's post array
        await userModel.findByIdAndUpdate(userId, 
            { $push: {posts: savedPost._id}},
            { new: true }
        );
        // await fs.unlink(file['previewPix'][0].path)
        // await fs.unlink(file['detailPix'][0].path)

        console.log("post saved successfully")
        return res.json(savedPost);

    } catch (error){
        // await fs.unlink(file['previewPix'][0].path)
        // await fs.unlink(file['detailPix'][0].path)
        console.log(error)
        res.status(500).json({error})

    }
}

const getSinglePost = async (req, res)=>{
   const postId = req.params.id

   try{
      
      if(!postId) {
         return res.json({message: 'User ID is required'})
      }
      
      const post = await postModel.findById(postId)

      if(!post){
        return res.json({message:"post not found"})
      }

      const { title, desc, creator, ...others } = post

      res.json( post.toObject() )

      console.log("post ID:", req.params.id)

   }catch(err){
       console.log(err)
      return res.status(500).json({error: err})
   }
}

const deletePost =async (req, res)=>{
    const { postId } = req.query;
    const { userId } = req.body;

try {
    const post = await postModel.findById(postId);

    if(!post){
        return res.send('Post not found')
    }

    if(userId != post.creator){
        return res.send('unauthorised')
    }
    
        await postModel.findByIdAndDelete(postId);
        return res.send('post has been deleted')

    } catch (error) {
        console.log(error.message)
        return res.send(error.message)
    }
}

const getUsersPosts = async (req, res)=>{
    const { userId } = req.query;

    try {
        const posts = await postModel.find({creator: userId});
        return res.json(posts)
    } catch (error) {
        return res.send(error.message)
    }
}

const updatePost = async(req, res)=>{
    const { postId, userId } = req.query;
    const body = req.body;

    const post = await postModel.findById(postId);
    if(!post) {
        return res.send('Post not found')
    }

    if(userId != post.creator) {
        return res.send('You can only update your post')
        }

    try {
        await postModel.findByIdAndUpdate(postId, {...body}, {new: true})
        return res.send('Post updated successfully')

    } catch (error) {
        return res.send(error.message)
    }
}

module.exports = { createPost, getSinglePost, deletePost, getUsersPosts, updatePost}