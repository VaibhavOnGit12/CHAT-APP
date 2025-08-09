import User from "../models/user.model.js";   
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/jwt.js"; // Import the JWT generation function
import cloudinary from "../lib/cloudinary.js";
// import crypto from "crypto";


export const signup =async  (req, res) => {
   const { fullName, email,password }  = req.body
   try {  

    if(!fullName || !email || !password){
        return res.status(400).json({message: "Please fill all the fields"});
    }

    if(password.length < 7)
        {
        return res.status(400).json({message: "Password must be atleast of 7 characters"});
        }

    const user = await User.findOne({email})

     if(user) return res.status(400).json({message: "Email already exists"});
   
   const salt = await bcrypt.genSalt(10);
   const hashedPassword = await bcrypt.hash(password, salt)

   const newUser = new User({
    fullName:fullName,
    email:email,
    password:hashedPassword,
   })

   if(newUser){
        //generate jwt token here

       const token = generateToken(newUser._id, res);
        await newUser.save();             // save the user in database

        res.status(201).json({
            _id: newUser._id,
            fullName: newUser.fullName,
            email: newUser.email,
            token: generateToken(newUser._id, res) // Generate and send the token
        });

   }else{
    res.send(400).json({message: "Invalid user data"});
   }
   
   
    } catch(error){
        console.log("Error in signup controller", error.message);
        res.status(500).json({message: "Server Error"});
   }             
};


export const login = async (req, res) => {
    const {email, password} = req.body
    try{
         
        const user = await User.findOne({email});

        if(!user){
            return res.status(400).json({message:"Invalid Credentials"})
        }

        const isPasswordMatched = await bcrypt.compare(password, user.password);
        if(!isPasswordMatched){
            return res.status(400).json({message:"Invalid Credentials"})
        }
       const token =  generateToken(user._id, res);

        res.status(200).json({
            _id:user._id,
            fullName:user.fullName,
            email:user.email,
            profilePic: user.profilePic,
            token,
        });


    } catch(error) {
        console.log("Error in login controller", error.message);
        res.status(500).json({message: "Server Error"});
      

    }                  
};

export const logout = (req, res) => {
try{
    res.cookie("jwt", "", {maxAge:0});
    res.status(200).json({message: "Logout Successfully"});

}   catch(error){
    console.log("Error in logout controller", error.message);
    res.status(500).json({message: "Server Error"});
}            
};


export const updateProfile = async (req, res) => {
    try {
        const {profilePic} = req.body;
        const userId = req.user._id

        if(!profilePic){
            return res.status(404).json({message : "Profile pic is required"})
        }

        const uploadResponse = await cloudinary.uploader.upload(profilePic) 
        const updatedUser = await User.findByIdAndUpdate(
            userId,   //   id
            {profilePic : uploadResponse.secure_url},    //   updating
            {new : true}    //   returning the latest update
        )

        return res.status(200).json(updatedUser)

    } catch (error) {
        console.log("Error in updateProfile Contoller: ", error.message);
        return res.status(500).json({message : "Intenal Server Error"})        
    }
}


export const checkAuth = (req, res) => {
    try{
        res.status(200).json({userId:req.user.userId});
    } catch(error){
        console.log("Error in checkAuth controller", error.message);
        res.status(500).json({message: "Server Error"});
    }
}