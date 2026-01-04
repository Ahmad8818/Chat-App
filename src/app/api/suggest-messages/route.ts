 

 
// import { GoogleGenerativeAI } from "@google/generative-ai";
// import { NextResponse } from "next/server";

// // Gemini SDK works on Edge runtime
// export const runtime = "edge";

// export async function POST(req: Request) {
//   try {
//     const { messages } = await req.json();
//     const apiKey = process.env.GEMINI_API_KEY;

//     if (!apiKey) {
//       return NextResponse.json(
//         { message: "GEMINI_API_KEY is missing" },
//         { status: 500 }
//       );
//     }

//     const genAI = new GoogleGenerativeAI(apiKey);

//     // 1. Define the System Prompt
//     const systemPrompt = `
//       Create a list of three open-ended and engaging questions, 
//       formatted as a single string. Each question must be separated by " || ".
       
//       The questions are for an anonymous social messaging platform (like Qooh.me),
//       suitable for all types of users. Avoid sensitive or personal topics. 
//       Ask friendly, universal, curiosity-sparking questions.

//       Example Output:
//       What's a hobby you recently started? ||
//       If you could have dinner with any historical figure, who would it be? ||
//       What's a simple thing that makes you happy?

//       Make sure the questions create warmth, curiosity, and positive energy.
//     `;

//     // 2. Configure the Model
//     // We use 'gemini-1.5-flash' because it is fast, free, and smart (comparable to gpt-4o-mini)
//     // const model = genAI.getGenerativeModel({
//     //   model: "gemini-1.5-flash",
//     //   systemInstruction: systemPrompt, // Gemini handles system prompts here
//     // });
//     const model = genAI.getGenerativeModel({
//   model: "gemini-2.5-flash", // <--- Use the latest, recommended model
//   systemInstruction: systemPrompt,
// });

//     // 3. Convert OpenAI Message Format to Gemini Format
//     // OpenAI uses: { role: "user", content: "text" }
//     // Gemini uses: { role: "user", parts: [{ text: "text" }] }
//     // Note: Gemini roles are strictly "user" or "model" (instead of "assistant")
//     const validHistory = messages
//       .filter((msg: any) => msg.role !== "system") // Remove old system messages if any
//       .map((msg: any) => ({
//         role: msg.role === "assistant" ? "model" : "user",
//         parts: [{ text: msg.content }],
//       }));

//     // 4. Generate Content
//     // If there is chat history, we use startChat. If it's a single prompt, we could use generateContent.
//     // Assuming 'messages' contains the history + the latest user prompt at the end.
    
//     let text = "";

//     if (validHistory.length > 0) {
//       // Extract the last message (the new prompt) from the history
//       const lastMessage = validHistory[validHistory.length - 1].parts[0].text;
      
//       // Get previous history (everything except the last message)
//       const previousHistory = validHistory.slice(0, -1);

//       const chat = model.startChat({
//         history: previousHistory,
//       });

//       const result = await chat.sendMessage(lastMessage);
//       text = result.response.text();
//     } else {
//       // Fallback if no messages were sent, just trigger the system prompt
//       const result = await model.generateContent("Generate the questions please.");
//       text = result.response.text();
//     }

//     return NextResponse.json({ text });

//   } catch (error: any) {
//     console.error("Gemini API Error:", error);

//     // Google Generative AI errors are structured differently than OpenAI's
//     // We return a generic error structure similar to your previous one
//     return NextResponse.json(
//       {
//         name: "GeminiError",
//         status: 500,
//         message: error.message || "An error occurred with Google Gemini",
//       },
//       { status: 500 }
//     );
//   }
// }



import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Edge runtime
export const runtime = "edge";

type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function POST(req: Request) {
  try {
    const { messages }: { messages: Message[] } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ message: "GEMINI_API_KEY is missing" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const systemPrompt = `
      Create a list of three open-ended and engaging questions, 
       formatted as a single string. Each question must be separated by " || ".
       
       The questions are for an anonymous social messaging platform (like Qooh.me),
       suitable for all types of users. Avoid sensitive or personal topics. 
       Ask friendly, universal, curiosity-sparking questions.

       Example Output:
       What's a hobby you recently started? ||
       If you could have dinner with any historical figure, who would it be? ||
       What's a simple thing that makes you happy?

       Make sure the questions create warmth, curiosity, and positive energy.
    `;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemPrompt,
    });

    const validHistory = (messages || [])
      .filter((msg) => msg.role !== "system")
      .map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

    let text = "";

    if (validHistory.length > 0) {
      const lastMessage = validHistory[validHistory.length - 1].parts[0].text;
      const previousHistory = validHistory.slice(0, -1);

      const chat = model.startChat({ history: previousHistory });
      const result = await chat.sendMessage(lastMessage);

      text = typeof result.response.text === "function" ? result.response.text() : String(result.response);
    } else {
      const result = await model.generateContent("Generate the questions please.");
      text = typeof result.response.text === "function" ? result.response.text() : String(result.response);
    }

    return NextResponse.json({ text });

  } catch (error: unknown) {
    const err = error instanceof Error ? error : new Error("Unknown error");
    console.error("Gemini API Error:", err);

    return NextResponse.json(
      { name: "GeminiError", status: 500, message: err.message },
      { status: 500 }
    );
  }
}
