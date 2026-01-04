 

// /app/api/get-messages/route.ts
import { 
  // NextRequest,
   NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
 
export async function GET() {
  
  try {
    // 1️⃣ Connect to DB
    await dbConnect();

    // 2️⃣ Get user session
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json(
        { message: "Not authenticated", success: false },
        { status: 401 }
      );
    }

    // 3️⃣ Find user by email (unique)
    const user = await UserModel.findOne({ email: session.user.email }).lean();

    if (!user) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    // 4️⃣ Return messages
    const messages = user.messages || [];
    // const messages: Message1[] = user.messages || [];
    // Sort messages by createdAt descending
    messages.sort((a, b) => (b.createdAt.getTime()  ) - (a.createdAt.getTime()  ));

    return NextResponse.json(
      { message: "Messages retrieved successfully", success: true, messages },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/get-messages error:", error);
    return NextResponse.json(
      { message: "An error occurred while getting messages", success: false },
      { status: 500 }
    );
  }
}
