// 'use client'
// import React, { useEffect, useState } from 'react'
// import { zodResolver } from "@hookform/resolvers/zod"
// import { useForm } from "react-hook-form"
// import * as z  from "zod"
// import Link from 'next/link'
// import { useDebounceValue } from 'usehooks-ts'
// import { useRouter } from 'next/navigation'
// import axios, { AxiosError } from 'axios'
// import { apiResponse } from '@/types/apiResponse'
// import {Loader2} from 'lucide-react'
// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { signInSchema } from '@/schemas/signInSchema'
// import { signIn } from 'next-auth/react'
//  const page = () => {
   
//    const [isSubmitting, setIsSubmitting] = useState(false)
//    // add toast here
//    const router = useRouter()
//    // zod implementation
//    const form = useForm<z.infer<typeof signInSchema>>({
//         resolver: zodResolver(signInSchema),
//         defaultValues: {
//             identifier: '',
//             password: ''
//         }
//    })

   


//    const onSubmit = async( data: z.infer<typeof signInSchema>)=>{
//     setIsSubmitting(true)
//    const result = await signIn('credentials',
//       {
//         redirect: false,
//         identifier: data.identifier,
//         password: data.password,
//       })
//       if(result?.error){
//         if(result.error == 'CredentialsSignin'){
//           console.log(result.error)
//         alert('login Failed')

//         }else{
//           alert("login error2")
//           console.log("signinError",result.error)

//         }
        
//       }
//       if(result?.url){
//         alert("redirect Dashboard")
//         router.replace('/dashboard')
//       }
       
//       setIsSubmitting(false)
//    }

//    return (
//      <div className='flex justify-center items-center min-h-screen bg-gray-100'>
//       <div className="w-full max-w-md p-8 space-y-8 bg-white 
//       rounded-md shadow-md ">
//         <div className="text-center">
//           <h1 className='text-4xl font-extrabold tracking-tight lg:text-5xl
//           mb-6 '>
//             join Message Box
//           </h1>
//           <p className='mb-4'>
//             sign in to start your anonymous adventure
//           </p>
//         </div>
//         <Form {...form}>
//         <form 
//         onSubmit={form.handleSubmit(onSubmit)}
//         className='space-y-6'>
           
//          <FormField
//           control={form.control}
//           name="identifier"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Email/UserName</FormLabel>
//               <FormControl>
//                 <Input type='email' placeholder="email/username" 
//                 {...field}
//                 />
//               </FormControl>
//               <FormDescription>
//                 This is your public display email.
//               </FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
//          <FormField
//           control={form.control}
//           name="password"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Password</FormLabel>
//               <FormControl>
//                 <Input type='password' placeholder="password" 
//                 {...field}
               
//                 />
//               </FormControl>
//               <FormDescription>
//                 This is your public display name.
//               </FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
//         <Button type="submit" disabled={isSubmitting}>
//           {
//             isSubmitting ? (
//               <>
//               <Loader2 className='mr-2 h-4 w-4 animate-spin' />
//               Please wait...
//               </>
              
//             ): ('Sign In')
//           }
//         </Button>
//         </form>
//         </Form>
//         <div className="text-center">
//           <p>
//             Already a member?{' '}
//             <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
//               Sign Up
//             </Link>
//           </p>
//         </div>

//       </div>
//      </div>
//    )
//  }
 
//  export default page

// 'use client';

// import { zodResolver } from '@hookform/resolvers/zod';
// import { useForm } from 'react-hook-form';
// import * as z from 'zod';
// import { signIn } from 'next-auth/react';
// import {
//   Form,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from '@/components/ui/form';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// // import { useToast } from '@/components/ui/use-toast';
// import { signInSchema } from '@/schemas/signInSchema';

// export default function SignInForm() {
//   const router = useRouter();

//   const form = useForm<z.infer<typeof signInSchema>>({
//     resolver: zodResolver(signInSchema),
//     defaultValues: {
//       identifier: '',
//       password: '',
//     },
//   });

//   // const { toast } = useToast();
//   const onSubmit = async (data: z.infer<typeof signInSchema>) => {
//     const result = await signIn('credentials', {
//       redirect: false,
//       identifier: data.identifier,
//       password: data.password,
//     });

//     if (result?.error) {
//       if (result.error === 'CredentialsSignin') {
//         // toast({
//         //   title: 'Login Failed',
//         //   description: 'Incorrect username or password',
//         //   variant: 'destructive',
//         // });
//       } else {
//         // toast({
//         //   title: 'Error',
//         //   description: result.error,
//         //   variant: 'destructive',
//         // });
//       }
//     }

//     if (result?.url) {
//       router.replace('/dashboard');
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-800">
//       <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
//         <div className="text-center">
//           <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
//             Welcome Back to True Feedback
//           </h1>
//           <p className="mb-4">Sign in to continue your secret conversations</p>
//         </div>
//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//             <FormField
//               name="identifier"
//               control={form.control}
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Email/Username</FormLabel>
//                   <Input {...field} />
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <FormField
//               name="password"
//               control={form.control}
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Password</FormLabel>
//                   <Input type="password" {...field} />
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <Button className='w-full' type="submit">Sign In</Button>
//           </form>
//         </Form>
//         <div className="text-center mt-4">
//           <p>
//             Not a member yet?{' '}
//             <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
//               Sign up
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
 
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { signIn } from 'next-auth/react';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { signInSchema } from '@/schemas/signInSchema';

export default function SignInForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof signInSchema>) => {
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const result = await signIn('credentials', {
        redirect: false,
        identifier: data.identifier,
        password: data.password,
      });

      if (result?.error) {
        if (result.error === 'CredentialsSignin') {
          setErrorMessage('Incorrect username or password');
        } else {
          setErrorMessage(result.error);
        }
      } else if (result?.url) {
        router.replace('/dashboard');
      }
    } catch (err) {
      setErrorMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Welcome Back to True Feedback
          </h1>
          <p className="mb-4">Sign in to continue your secret conversations</p>
          {errorMessage && (
            <p className="text-red-600 font-medium">{errorMessage}</p>
          )}
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              name="identifier"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email/Username</FormLabel>
                  <Input {...field} placeholder="Enter your email or username" />
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <Input type="password" {...field} placeholder="Enter your password" />
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button className="w-full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </Form>

        <div className="text-center mt-4">
          <p>
            Not a member yet?{' '}
            <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}


