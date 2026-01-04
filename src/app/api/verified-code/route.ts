import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
// import {z} from "zod";

// export const verifyCodeQuerySchema = z.object({
//     email:z.string().email("Invalid email address"),
//     verifyCode:z.string().min(6,"Verify code must be 6 characters").max(6,"Verify code must be 6 characters")
// })
export async function POST (request:Request){
    await dbConnect();
    try {
         // the client will send userName and code if you test the api in postman
         //  so you send a json file like this {"userName":"testuser","code":"123456"}
         // because the api only accepts userName and code in the request body 
        const {userName, code} = await request.json(); 
        
      const decodedUserName = decodeURIComponent(userName);
       const user = await UserModel.findOne({
        userName:decodedUserName,
       })
         if(!user){
            return Response.json({
                success:false,
                message:"User not found"
            },
            {status:404}
            )
         }

         const isCodeValid = user.verifyCode === code
         const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date()
            if(isCodeValid && isCodeNotExpired){
                user.isVerified = true;
                await user.save();
                return Response.json({
                    success:true,
                    message:"User verified successfully"
                },{status:200})
            } else if(!isCodeNotExpired){
                return Response.json({
                    success:false,
                    message:"Verify code has expired please sign up again to get a code "
                },
                {status:400}
                )
            }else{
                return Response.json({
                    success:false,
                    message:"Invalid verify code"
                    
                },
                {status:400}
                )
            }
        
    } catch (error) {
        console.log("Error verifying code:", error);
        return Response.json({
            success:false,
            message:"error verifying code"
        },
        {status:500}
    )
     }
    }