import mongoose,{Schema,Document} from "mongoose";
// import { Content } from "next/font/google";
// import { string } from "zod";

// export interface Message extends Document{
//     content:string;
//     createdAt:Date
// }
export interface Message {
  _id: mongoose.Types.ObjectId;
  content: string;
  createdAt: Date;
}


const messageSchema :Schema<Message> = new Schema({
   content:{
    type:String,
    required:true
   } ,
   createdAt:{
    type:Date,
    required:true,
    default:Date.now
   },
},
   { _id: true } 

)

export interface User extends Document{
    userName:string;
    email:string;
    password:string;
    verifyCode:string;
    verifyCodeExpiry:Date;
    isVerified:boolean;
    isAcceptingMessage:boolean;
    messages:Message[];

}

const userSchema :Schema<User> = new Schema({
   userName:{
    type:String,
    required:[true,"userName is required"],
    trim:true,
    unique:true
   } ,
   email:{
    type:String,
    required:[true,"Email is required"],
    unique:true,
    matchAll:[/.+\@.+\..+/,'Please Choose Valid Email Address']
   },
   password:{
    type:String,
    required:[true,"Password is required"],
   },
    verifyCode:{
    type:String,
    required:[true,"Verify Code is required"],
   },
    verifyCodeExpiry:{
    type:Date,
    required:[true,"Verify Code Expiry is required"],
   },
    isVerified :{
    type:Boolean,
    default:false
   },
    isAcceptingMessage :{
    type:Boolean,
    default:true
   },
   messages:[
    messageSchema
   ],
  
})


const UserModel = (mongoose.models.User as mongoose.Model<User>) ||
 mongoose.model<User>("User",userSchema)
 export default UserModel