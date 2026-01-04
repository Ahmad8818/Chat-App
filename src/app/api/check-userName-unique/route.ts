import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import {z} from "zod";
import { userNameValidation } from "@/schemas/signUpSchema";

const userNameQueerySchema = z.object({
    userName:userNameValidation
})

export async function GET (request:Request){

    await dbConnect();
    try {
        const {searchParams} = new URL(request.url);
        // localhost:3000/api/check-userName-unique?userName=ahmad?phone=Andoid
                const queeryParam = { 
        userName : searchParams.get("userName")
        }
        // validate with zod
       const result =  userNameQueerySchema.safeParse(queeryParam);
       console.log("Zod validation result:", result); //TODO:remove
         if(!result.success){
            const userNameErrors = result.error.format().userName?._errors || [];
            return Response.json({
                success:false,
                message:userNameErrors.length > 0 ? userNameErrors.join(", ") : "Invalid userName",
                 
            },
            {status:400}
            )
         }

         const {userName} = result.data;
            const existingUser = await UserModel.findOne({
            userName,
            isVerified:true,

        }).exec();
        if(existingUser){
            return Response.json({
                success:false,
                message:"userName already exists"
            },
            {status:409}
            )
        }
        return Response.json({
            success:true,
            message:"userName is available"
        },
        {status:200}
        )
    } catch (error) {
       console.error("Error checking userName uniqueness:", error); 
       return Response.json({
        success:false,
        message:"Internal Server Error"
       },
       {status:500}
    )

}
}