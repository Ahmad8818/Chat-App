import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
// import { messageSchema } from "@/schemas/messageSchema";
import { Message } from "@/model/User";

export async function POST(req: Request) {
    await dbConnect();

    const {userName, content} = await req.json();
    try {
       const user = await  UserModel.findOne({userName: userName}); 
         if (!user) {
        return Response.json(
            {
                message: "User not found.",
                success: false
            }, { status: 404 }
        )
    }
    // is user accepting messages?
    if (!user.isAcceptingMessage){
        return Response.json(
            {
                message: "User is not accepting messages.",
                success: false
            }, { status: 403 }
        )
    } 
     const newMessage = {
        content,
        createdAt: new Date(),
     }
     user.messages.push(newMessage as Message);
        await user.save();
        return Response.json(
            {
                message: "Message sent successfully.",
                success: true
            }, { status: 200 }
        )
    } catch (error) {
        console.log("An unexpected error occurred:", error);
        return Response.json(
        {
            message: "An error occurred while sending the message.",
            success: false
        },
        { status: 500 }
        );
    }
}