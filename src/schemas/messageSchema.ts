import {z} from "zod"

export const messageSchema = z.object({
    content: z
    .string()
    .min(10,{message:"Contend must be Atleast of 10 Chracter"}) 
    .max(300,{message:"Contend must be no longer than 300 Chracter"})
})