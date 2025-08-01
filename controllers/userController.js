const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const signUp = async(req, res)=>{
    const { name, email, password, ...others } = req.body;

    if(!email || !password) {
        return res.send({message: 'Input valid credentials'})
    }

     const userExit = await userModel.findOne({email});

     if(userExit){
        return res.send({message:'user already exist'})
     }

     const hashedPassword = await bcrypt.hash(password, 10)

     try{
        const newUser = new userModel({
            name,
            email,
            password:hashedPassword, 
            ...others
        })
        console.log(newUser)

        const savedUser = await newUser.save()
        return res.json(savedUser)

     }catch(error){
        console.log(error.message)
        res.status(500).json({error})
     }

} 

const login = async (req, res)=>{
    const { email, password } = req.body;

    try{
        const user = await userModel.findOne({email});
        if (!user){
            return res.send('User not found')
        };

        const matchPassword = await bcrypt.compare(password, user.password);
        if(!matchPassword){
            return res.send('Incorrect password')
        }

        const token =jwt.sign(
            {userId:user._id}, 
            process.env.JWT_SECRET,
            { expiresIn: '1d'}
        );

        console.log(token)

        res.send('Login successful', token)
    } catch (error){
        console.log(error)
        res.send(error.message)
    }
};


const getUser = async (req, res)=>{
   const { userId } = req.query

   try {
      const user = await userModel.findById(userId)
      .populate("kyc")
      .populate("posts")
      .populate('books')

      console.log(user)
      return res.json(user)

   } catch (error) {
      res.send(error.message)
   }
}

const deleteUser = async (req, res)=>{
   const { userId } = req.query;

   try {
      await userModel.findByIdAndDelete(userId);
      console.log("user deleted successfully!")
      return res.send('user deleted successfully!')
   } catch (error) {
     return res.send(error.message)
   }
}

const updateUser = async(req, res)=>{
   const { userId, ...others } = req.body
  
   try {
      const updatedUser = await userModel.findByIdAndUpdate(
         userId,
         { ...others},
         { new: true } 
      )
      return res.json(updatedUser)

   }catch(error) {
      return res.send(error.message)
   }
}


module.exports = {
    signUp,
    login,
    getUser,
    updateUser,
    deleteUser,
}