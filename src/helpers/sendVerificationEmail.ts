import { resend } from "@/lib/resend"; 
import {verificationEmail} from "../../emails/verificationEmail"
import { apiResponse } from "@/types/apiResponse";
// import { success } from "zod";

export async function sendVerificationEmail(
    email:string,
    userName:string,
    verifyCode:string
): Promise<apiResponse> {
   try {
    const emailContent = verificationEmail({
        userName: userName, // <-- explicitly map username
        otp: verifyCode     // <-- explicitly map OTP
    });

    await resend.emails.send({
        from:"onboarding@resend.dev",
        to:email,
        subject:"Message Box | Verification code",
        react:emailContent
    })
   return{success:true, message:"Verification email send Successfully"}
    
   } catch (emailError) {
    console.error("Error sending verification email",emailError)
   return{success:false, message:"Failed to send verification Email"}
} 
}

