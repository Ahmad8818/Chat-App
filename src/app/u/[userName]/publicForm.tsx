'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Props {
  userName: string;
}

export default function PublicProfilePage({ userName }: Props) {
  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const getSuggestions = async () => {
    setLoading(true);
    setSuggestions([]);

    const res = await fetch("/api/suggestions", { method: "POST" });
    if (!res.body) return;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      setSuggestions((prev) => [...prev, chunk]);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-10">
      {/* PART 1: SEND MESSAGE */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-2xl">Public Profile Link</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Send Anonymous Message to <b>{userName}</b>
          </p>
          <Textarea
            placeholder="Write your anonymous message here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button
  disabled={!message}
  className="mx-auto block"
  onClick={async () => {
    if (!message) return;
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: userName, message }),
      });

      if (res.ok) {
        alert('Message sent!');
        setMessage('');
      } else {
        alert('Failed to send message.');
      }
    } catch (err) {
      console.error(err);
      alert('Error sending message.');
    }
  }}
>
  Send It
</Button>
        </CardContent>
      </Card>

      {/* PART 2: SUGGEST MESSAGES */}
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

      {/* PART 3: CTA */}
      <Card className="text-center">
        <CardContent className="space-y-4 py-6">
          <h2 className="text-xl font-semibold">Get Your Message Board</h2>
          <Button>Create Your Account</Button>
        </CardContent>
      </Card>
    </div>
  );
}
