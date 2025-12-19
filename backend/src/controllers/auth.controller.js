import {User} from '../models/user.model.js';
import {ApiResponse} from '../utils/ApiResponse.js';    
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';



const registerUser =asyncHandler(async (req,res)=>{ 
    
    const {username,password,email,role}=req.body;
    console.log(username,email,password,role);

    // every field is must required 

    if(
        [email,username,password,role].some((field) => field?.trim()==="")
    ){
        throw new ApiError(400,'All fields are required')
    }

    // check if user already exists 
    // to check we have to query the database

    const exisitingUser = await User.findOne(
        {
            $or:[
                {username},
                {email}
            ]
        }
    )

    if(exisitingUser){
        throw new ApiError(409,'User Already Exists')
        // we can also do if user exit we directly login  the user
    }

    // if user not exist we will create the user 

    // handle avatar image
    // Behavior: if client uploaded a file (req.file) -> upload to Cloudinary and use returned URL
    // If client provided a default avatar URL (req.body.avatarUrl) -> use it directly (no upload)
    let avatarUrl = null;
    if (req.file) {
        const uploaded = await uploadOnCloudinary(req.file.path);
        avatarUrl = uploaded?.secure_url || null;
    } else if (req.body && req.body.avatarUrl) {
        avatarUrl = req.body.avatarUrl;
    }

    const user = await User.create(
        {
            username:username.toLowerCase(),
            email,
            password,
            role,
            avatar:avatarUrl

        }
    )
       //removing password and refreshToken from reponse to 
    const createdUser =await User.findById(user._id).select(
        "-password -refreshToken"
    )

    if(!createdUser){
        throw new ApiError("500","Something went wrong while registering the user ")
    }


    return res.status(201).json(
        new ApiResponse(200, createdUser, "User registered successfully")
    )

    
})