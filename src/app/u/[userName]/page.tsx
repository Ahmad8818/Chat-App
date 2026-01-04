"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useParams } from "next/navigation";
import axios, { AxiosError } from "axios";
import { apiResponse } from "@/types/apiResponse";
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { acceptMessageSchema } from "@/schemas/acceptMessageSchema";
// import { useSession } from "next-auth/react";
 
// import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    // Add your custom properties here
    isAcceptingMessage?: boolean;
  }
}

  
export default function PublicProfilePage() {
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [acceptMessages, setAcceptMessages] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const params = useParams<{ userName: string }>();
  const username = params.userName;
  // const { data: session, status } = useSession();
 
 
   
 
 const fetchAcceptMessages = async () => {
  setLoading(true);
  try {
    const response = await axios.get<apiResponse>("/api/accept-messages");
    setAcceptMessages(response.data.isAcceptingMessage ?? false);
  } catch (error) {
    const axiosError = error as AxiosError<apiResponse>;
    console.error(axiosError);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchAcceptMessages();
}, []);

const sendMessage = async () => {
  if (!message) return;

  //   Check if user accepts messages
  if (!acceptMessages) {
    alert("User is not accepting messages.");
    return;
  }

  setLoading(true);
  try {
    const response = await axios.post<apiResponse>("/api/send-message", {
      userName: username,
      content: message,
    });

    if (response.data.success) {
      
      alert("Message sent successfully!");
      setMessage("");
    } else {
      alert(response.data.message || "Failed to send message");
    }
  } catch (error) {
    const axiosError = error as AxiosError<apiResponse>;
    console.error(axiosError);
    alert(axiosError.response?.data?.message || "An error occurred");
  } finally {
    setLoading(false);
  }
};
 
 const getSuggestions = async () => {
  try {
    setLoading(true);
    setSuggestions([]);

    const res = await axios.post("/api/suggest-messages", {
      messages: [
        {
          role: "user",
          content: "Generate friendly anonymous questions"
        }
      ]
    });

    // Gemini response text
    const text: string = res.data.text || "";

    // Split using "||" and clean whitespace
    const parsedSuggestions = text
      .split("||")
      .map(q => q.trim())
      .filter(Boolean);

    setSuggestions(parsedSuggestions);

  } catch (error) {
    console.error("Failed to get suggestions:", error);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-10">
       
      
  <Card>
      <CardHeader>
        <CardTitle className="text-center text-2xl">
          Public Profile Link
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Send Anonymous Message to <b>{username}</b>
        </p>
        <Textarea
          placeholder="Write your anonymous message here"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <Button
          onClick={sendMessage}
          disabled={!message || loading}
          className="mx-auto block"
        >
          {loading ? "Sending..." : "Send It"}
        </Button>
      </CardContent>
    </Card>
       
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Messages</CardTitle>
          <Button variant="secondary" onClick={getSuggestions}>
            {loading ? "Generating..." : "Suggest Messages"}
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-sm mb-3 text-muted-foreground">
            Click on any message below to select it.
          </p>
          <ScrollArea className="h-48 rounded-md border p-2">
            <div className="space-y-2">
              {suggestions.map((msg, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setMessage(msg)}
                >
                  {msg}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

       
      <Card className="text-center">
        <CardContent className="space-y-4 py-6">
          <h2 className="text-xl font-semibold">Get Your Message Board</h2>
          <Button >Create Your Account</Button>
        </CardContent>
      </Card>
    </div>
  );
}

 
 