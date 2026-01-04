 

 
'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from 'axios';
import { Loader2, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { acceptMessageSchema } from '@/schemas/acceptMessageSchema';
import { MessageCard } from '@/components/MessageCard';
import { apiResponse } from '@/types/apiResponse';
import { Message } from '@/model/User';
import { Session } from 'next-auth';

export default function UserDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [canRender, setCanRender] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSwitchLoading, setIsSwitchLoading] = useState(false);

  const form = useForm({ resolver: zodResolver(acceptMessageSchema) });
  const { register, watch, setValue } = form;
  const acceptMessages = watch('acceptMessages');

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/sign-in');
    } else if (status === 'authenticated') {
      setCanRender(true);
    }
  }, [status, router]);
// note:test

  // Fetch messages
  const fetchMessages = useCallback(async (refresh: boolean = false) => {
    setIsLoading(true);
    setIsSwitchLoading(false)
    try {
      const response = await axios.get<apiResponse>('/api/get-messages');
      setMessages(response.data.messages || []);

    } catch (error) {
      console.error(error as AxiosError<apiResponse>);
    } finally {
      setIsLoading(false);
      setIsSwitchLoading(false);

    }
  }, [setIsLoading, setMessages]);

  // Fetch accept messages switch
  const fetchAcceptMessages = useCallback(async () => {
    setIsSwitchLoading(true);
    try {
      const response = await axios.get<apiResponse>('/api/accept-messages');
      setValue('acceptMessages', response.data.isAcceptingMessage ??false  );
    } catch (error) {
      console.error(error as AxiosError<apiResponse>);
    } finally {
      setIsSwitchLoading(false);
    }
  }, [setValue]);

  const handleSwitchChange = async () => {
    try {
      await axios.post<apiResponse>('/api/accept-messages', {
        // acceptMessages: !acceptMessages,
         acceptedMessages: !acceptMessages,
      });
      setValue('acceptMessages', !acceptMessages);
    } catch (error) {
      console.error(error as AxiosError<apiResponse>);
    }
  };
 

const handleDeleteMessage = (messageid: string) => {
  setMessages((prev) =>
    prev.filter((message) => message._id.toString() !== messageid)
  );
};



 
  // Fetch data once user is authenticated
  useEffect(() => {
    if (canRender) {
      fetchMessages();
      fetchAcceptMessages();
    }
  }, [canRender, fetchMessages, fetchAcceptMessages]);

  if (status === 'loading' || !canRender) {
    return <div>Loading...</div>;
  }

  const userName = session?.user?.userName || session?.user?.email || 'User';
  const baseUrl = `${window.location.protocol}//${window.location.host}`;
  const profileUrl = `${baseUrl}/u/${userName}`;
  const copyToClipboard = () => navigator.clipboard.writeText(profileUrl);

  return (
    <div className="my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded w-full max-w-6xl">
      <h1 className="text-4xl font-bold mb-4">User Dashboard</h1>

      <div className="mb-4">
        <h2 className="text-lg font-semibold mb-2">Copy Your Unique Link</h2>
        <div className="flex items-center">
          <input
            type="text"
            value={profileUrl}
            disabled
            className="input input-bordered w-full p-2 mr-2"
          />
          <Button onClick={copyToClipboard}>Copy</Button>
        </div>
      </div>

      <div className="mb-4">
        <Switch
          {...register('acceptMessages')}
          checked={acceptMessages}
          onCheckedChange={handleSwitchChange}
          disabled={isSwitchLoading}
        />
        <span className="ml-2">
          Accept Messages: {acceptMessages ? 'On' : 'Off'}
        </span>
      </div>

      <Separator />

      <Button
       className="mt-4" 
       variant="outline" 
       onClick={(e)=>{
        e.preventDefault();
        fetchMessages(true);
       }}>
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <RefreshCcw className="h-4 w-4" />
        )}
      </Button>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {messages.length > 0 ? (
          messages.map((message) => (
           <MessageCard
        key={message._id.toString()}
        message={message}
        onMessageDelete={handleDeleteMessage}
     />
          ))
        ) : (
          <p>No messages to display.</p>
        )}
      </div>
    </div>
  );
}
