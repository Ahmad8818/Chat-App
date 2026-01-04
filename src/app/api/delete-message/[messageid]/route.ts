
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

// DELETE /api/delete-message/[messageid]
export async function DELETE(request: NextRequest) {
  await dbConnect();

  // Get session
  const session = await getServerSession(authOptions);
  if (!session?.user?._id) {
    return NextResponse.json(
      { success: false, message: "Not authenticated" },
      { status: 401 }
    );
  }

  // Extract messageId from URL (App Router safe)
  const url = new URL(request.url);
  const paths = url.pathname.split("/"); // ['/api', 'delete-message', '<messageId>']
  const messageId = paths[paths.length - 1];

  console.log("userIdfotMessageDelete", session.user._id);
  console.log("messageIdfotMessageDelete", messageId);

  try {
    // Delete message from user's messages array
    const updateResult = await UserModel.updateOne(
      { _id: session.user._id }, // keep string
      { $pull: { messages: { _id: messageId } } }
    );

    if (updateResult.modifiedCount === 0) {
      return NextResponse.json(
        { success: false, message: "Message not found or already deleted" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Message deleted" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting message:", error);
    return NextResponse.json(
      { success: false, message: "Error deleting message" },
      { status: 500 }
    );
  }
}


