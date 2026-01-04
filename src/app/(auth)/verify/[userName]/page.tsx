'use client'
import { verifySchema } from '@/schemas/verifySchema';
import { apiResponse } from '@/types/apiResponse';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from 'axios';
import { useParams, useRouter } from 'next/navigation';
import React from 'react'
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
const VerifuAccount = () => {
    const router = useRouter();
    const params = useParams<{ userName: string }>();
    const form = useForm<z.infer<typeof verifySchema>>({
            resolver: zodResolver(verifySchema),
             defaultValues: {
                code: ''
             }
       })
    const submit = async (data: z.infer<typeof verifySchema>) => {
        try {
          // const res =
           await axios.post(`/api/verified-code`,
            {
                userName: params.userName,
                code: data.code
            })
            router.replace('/sign-in')
        } catch (error) {
           const axiosError = error as AxiosError<apiResponse>
           console.log(axiosError.response?.data.message || 'Something went wrong') 
        }
    }
    



  return (
    <>
    <div className="flex justify-center items-center min-h-screen
     bg-gray-100">
        <div className="bg-white p-8 rounded shadow-md w-full 
        max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-center">
                Verify Your Account
            </h2>
            <Form {...form}>
        <form onSubmit={form.handleSubmit(submit)}
        className='space-y-6'>
           <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Verification Code</FormLabel>
              <FormControl>
                <Input placeholder="Enter your verification code" 
                {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      
        <Button type="submit"  >
            Verify Account
        </Button>
        </form>
        </Form>

        </div>
    </div>
    </>
  )
}

export default VerifuAccount