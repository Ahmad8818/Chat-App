import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";
// import { success } from "zod";

export async function POST(request:Request){
    await dbConnect()
    try {
      const {userName ,email, password}= await  request.json()
      const existingUserVerifiedByUsername = await UserModel.findOne({  
        userName,
        isVerified:true
      })
    if(existingUserVerifiedByUsername){
        return Response.json({
            success:false,
            message:"Username is already taken"
        },
        {status:400})
    }
    const existingUserVerifiedByEmail = await UserModel.findOne({
        email
    })
    const verifyCodeOtp = Math.floor(100000 + Math.random() * 900000).toString(); 
    if(existingUserVerifiedByEmail){
        if(existingUserVerifiedByEmail.isVerified){
            return Response.json({
                success:false,
                message:"Email is already registered"
            },
            {status:400}
        )
        }else{
            const hashPassword = await bcrypt.hash(password,10);
            existingUserVerifiedByEmail.password = hashPassword;
            existingUserVerifiedByEmail.verifyCode = verifyCodeOtp;
            existingUserVerifiedByEmail.verifyCodeExpiry = new 
            Date(Date.now() + 3600000) // 1 hour from now
            await existingUserVerifiedByEmail.save();
        }
    }else{
        const hashPassword = await bcrypt.hash(password,10);
        const expiryDate = new Date();
        expiryDate.setHours(expiryDate.getHours()+1); // 24 hours from now
        const newUser =  new UserModel({
            userName ,
            email,
            password:hashPassword,
            verifyCode:verifyCodeOtp,
            verifyCodeExpiry:expiryDate,
            isVerified:false,
            isAcceptingMessage:true,
            messages:[]

        })
        await newUser.save();
    }
    //send verification email
   const emailResponse =  await sendVerificationEmail(email,verifyCodeOtp,userName )
    if(!emailResponse.success){
        return Response.json({
            success:false,
            message:"Failed to send verification email"
        },
        {
            status:500
        })
    }
    return Response.json({
        success:true,
        message:"User registered successfully. Please check your email for the verification code."
    },
    {
        status:201
    })
} catch (error) {
        console.error("Error registring user",error)
        return Response.json(
            {
                success:false,
                message:"Error registring user"
            },
            {
                status:500
            }
        )
    }
}
 



