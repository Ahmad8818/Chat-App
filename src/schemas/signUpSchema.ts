import {
    // email,
    //  regex,
      z} from 'zod'
export const userNameValidation = z
.string()
.min(3,'userName must be atleast 3 characters')
.max(20,'userName must be no more then 20 characters')
.regex(/^[a-zA-Z0-9_]+$/, "Username must not contain special characters")


export const signUpSchema = z.object({
    userName: userNameValidation,
    email: z.string().email({message:"Invalid Email Address"}),
    password: z.string().min(6,{message:"Password must be Atleast 6 chracters"})
})