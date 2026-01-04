
import 
// NextAuth,
 { NextAuthOptions
  // , User as NextAuthUser
 } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
// import { ObjectId } from "mongodb";

// 🔹 Define the type returned by authorize() for TS safety
export interface AuthUser {
  _id: string;
  email: string;
  userName: string;
  isVerified: boolean;
  isAcceptingMessage: boolean;
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        identifier: { label: "Email or Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
async authorize(credentials) {
  try {
    if (!credentials?.identifier || !credentials?.password) return null;

    await dbConnect();

    const userDoc = await UserModel.findOne({
      $or: [{ email: credentials.identifier }, { userName: credentials.identifier }],
    });

    if (!userDoc || !userDoc.isVerified) return null;

    const isValid = await bcrypt.compare(credentials.password, userDoc.password);
    if (!isValid) return null;

    return {
      id: userDoc._id.toString(),   // required for NextAuth User type
      _id: userDoc._id.toString(),
      email: userDoc.email,
      userName: userDoc.userName,
      isVerified: userDoc.isVerified,
      isAcceptingMessage: userDoc.isAcceptingMessage,
    };
  } catch (err) {
    console.error("Authorize error:", err);
    return null; // <- Never throw
  }
}


    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id;
        token.email = user.email;
        token.userName = user.userName;
        token.isVerified = user.isVerified;
        token.isAcceptingMessage = user.isAcceptingMessage;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user._id = token._id as string;
        session.user.email = token.email as string;
        session.user.userName = token.userName as string;
        session.user.isVerified = token.isVerified as boolean;
        session.user.isAcceptingMessage = token.isAcceptingMessage as boolean;
      }
      return session;
    },
  },

  pages: {
    signIn: "/sign-in",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };

