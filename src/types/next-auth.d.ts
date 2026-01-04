import 'next-auth'
//1st method                             two method use both its work properly 
declare module 'next-auth' {
    interface User{
        _id?:string;
        isVerified?:boolean;
        isAcceptingMessage?:boolean;
        userName?:string;
    }
    interface Session {
        user: {
            _id?: string;
            isVerified?: boolean;
            isAcceptingMessage?: boolean;
            userName?: string;

        } & DefaultSession['user']
    }
}
//2nd method 
declare module 'next-auth/jwt' {
    interface JWT {
        _id?:string;
        isVerified?: boolean;
        isAcceptingMessage?: boolean;
        userName?: string;
    }
}