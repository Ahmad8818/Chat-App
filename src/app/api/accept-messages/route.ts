import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import {User} from "next-auth";

export async function POST(req: Request) {
await dbConnect();
const session = await getServerSession(authOptions);
const user: User = session?.user
if (!session || !session.user) {
    return Response.json(
    {
     message: "not authenticated" ,
     success:false},
    { status: 401 }
    );
}
const userId = user._id;
const {acceptedMessages} = await req.json();
try {
  const updatedUser = await UserModel.findByIdAndUpdate(
    userId,
    {isAcceptingMessage: acceptedMessages},
    { new: true }
  
  ) 
   if (!updatedUser) {
    return Response.json(
    {
        message: "User not found.",
        success: false
    }
    );
    }
    return Response.json(
    {
        message: "Messages acceptance status updated successfully.",
        success: true
    },
    { status: 200 }
    );
} catch (error) {
    return Response.json(
    {
        message: "An error occurred while accepting messages.",
        success: false,
        error:error
    },
    { status: 500 }
    );
}

}

export async function GET() {
await dbConnect();
const session = await getServerSession(authOptions);
const user: User = session?.user
if (!session || !session.user) {
    return Response.json(
    {
        message: "not authenticated" ,
        success:false
    },
    { status: 401 }
    );
}
const userId = user._id;
try {
    const user = await UserModel.findById(userId);
    if (!user) {
        return Response.json(
        {
            message: "User not found.",
            success: false
        },
        { status: 404 }
        );
    }
    return Response.json(
    {
        isAcceptingMessage: user.isAcceptingMessage,
        success: true
    },
    { status: 200 }
    );
} catch (error) {
    return Response.json(
    {
        message: "An error occurred while Geting messages acceptance status.",
        success: false,
        error:error
    },
    { status: 500 }
    );
}
}

