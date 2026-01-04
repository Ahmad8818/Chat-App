'use client'
import React, { useEffect, useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z  from "zod"
import Link from 'next/link'
import { useDebounceValue ,useDebounceCallback} from 'usehooks-ts'
import { useRouter } from 'next/navigation'
import { signUpSchema } from '@/schemas/signUpSchema'
import axios, { AxiosError } from 'axios'
import { apiResponse } from '@/types/apiResponse'
import {Loader2} from 'lucide-react'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
 const page = () => {
   const [userName, setUserName] = useState('') 
   const [userNameMessage, setUserNameMessage] = useState('')
   const [isLoading, setIsLoading]= useState(false)
   const [isCheckingUserName, setIsCheckingUserName] = useState(false)
   const [isSubmitting, setIsSubmitting] = useState(false)
   // add toast here
   const router = useRouter()
   const debounce = useDebounceCallback(setUserName, 300)
   // zod implementation
   const form = useForm<z.infer<typeof signUpSchema>>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            userName:'',
            email: '',
            password: ''
        }
   })

   useEffect(()=>{
    const checkUserNameUnique = async()=>{
        if(userName ){
            setIsCheckingUserName(true)
            setUserNameMessage('')
        }
        try {
          const res =  await axios.get(`/api/check-userName-unique?userName=${userName}`)
          setUserNameMessage(res.data.message)

        } catch (error) {
            const axiosError = error as AxiosError<apiResponse>
            setUserNameMessage(axiosError.response?.data.message || 'Something went wrong')
        } finally{
            setIsCheckingUserName(false)
        }
    }
    checkUserNameUnique();

   },[userName])

   const onSubmit = async( data: z.infer<typeof signUpSchema>)=>{
    setIsSubmitting(true)
    try {
    const res = await axios.post<apiResponse>(`/api/sign-up`, data)
    router.replace(`/verify/${userName}`)
      setIsSubmitting(false)
    } catch (error) {
        const axiosError = error as AxiosError<apiResponse>
        setIsSubmitting(false)
        console.log(axiosError.response?.data.message || 'Something went wrong')

      
    }
   }

   return (
     <div className='flex justify-center items-center min-h-screen bg-gray-100'>
      <div className="w-full max-w-md p-8 space-y-8 bg-white 
      rounded-md shadow-md ">
        <div className="text-center">
          <h1 className='text-4xl font-extrabold tracking-tight lg:text-5xl
          mb-6 '>
            join Message Box
          </h1>
          <p className='mb-4'>
            sign up to start your anonymous adventure
          </p>
        </div>
        <Form {...form}>
        <form 
        onSubmit={form.handleSubmit(onSubmit)}
        className='space-y-6'>
           <FormField
          control={form.control}
          name="userName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="username" 
                {...field}
                onChange={(e)=>{
                  field.onChange(e)
                  debounce(e.target.value)
                }}
                />
              </FormControl>
                {isCheckingUserName && <Loader2 className='animate-spin'/>}
                <p className={`text-sm ${userNameMessage === "userName is available" ? 'text-green-500' : 'text-red-500'}`} >test{userNameMessage}</p>

              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type='email' placeholder="email" 
                {...field}
                />
              </FormControl>
              <FormDescription>
                This is your public display email.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type='password' placeholder="password" 
                {...field}
                 
                />
              </FormControl>
              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting}>
          {
            isSubmitting ? (
              <>
              <Loader2 className='mr-2 h-4 w-4 animate-spin' />
              Please wait...
              </>
              
            ): ('Sign Up')
          }
        </Button>
        </form>
        </Form>
        <div className="text-center">
          <p>
            Already a member?{' '}
            <Link href="/sign-in" className="text-blue-600 hover:text-blue-800">
              Sign In
            </Link>
          </p>
        </div>

      </div>
     </div>
   )
 }
 
 export default page