// import OpenAi from "openai";
// import {OpenAIStream, StreamingTextResponse} from "ai";
// import { NextResponse } from "next/server";
// //Create an OpenAi Api client (that's edge friendly!)
// const openai = new OpenAi({
//     apiKey: process.env.OPENAI_API_KEY,
// });
// //Set the runtime to edge for best performance
// export const runtime = 'edge';
// export async function POST(req: Request) {
//    try {
//      const {messages} = await req.json();
//     //Ask OpenAI for a streaming chat completion given the promt
//     const response = await openai.chat.completions.create({
//         model: "gpt-3.5-turbo",
//         stream: true,
//         messages,
//     });
//     const stream = OpenAIStream(response);
//     return new StreamingTextResponse(stream);
//    } catch (error) {
//     if(error instanceof OpenAi.OpenAIError){
//         const {name,status,headers,message} = error;
//         return NextResponse.json({
//             name,
//             status,
//             headers,
//             message
//         },{status})

//     }else{
//        console.log("An unexpected error occurred:",error) 
//        throw error;
//     }
//    }


// }



// import OpenAI from "openai";
// import { streamText } from "ai";
// import { NextResponse } from "next/server";

// export const runtime = "edge";

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function POST(req: Request) {
//   try {
//     const promt = `Create a list of three open-ended and
//     engaging questions formatted as a single string. Each
//     question should be separated by '||'. These questions
//     are for an anonymous social messageing platform, like Qooh.me,
//     and should be suitable for a diverse audience.
//     Avoid personal or sensitive topics, focusing instead on
//     universal themes that encourage friendly interaction.
//     For example, you output should be structured like 
//     this: what's a hobby you've recently stareted? || 
//     if you could have dinner with any historical figure, 
//     who would it be? || what's a simple thing that makes you 
//     happy?. Ensure the questions are intriguing, foster curiosity, 
//     and contribute to a positive and welcoming conversation environment. ` 
//     const { messages } = await req.json();

//     const result = await streamText({
//       model: "gpt-4o-mini", // your model here
//       messages,
//     });

//     return result.toTextStreamResponse();

//   } catch (error: any) {
//     console.error("Error:", error);

//     return NextResponse.json(
//       {
//         name: error.name,
//         message: error.message,
//       },
//       { status: 500 }
//     );
//   }
// }

// import OpenAI from "openai";
// import { generateText, streamText } from "ai";
// import { NextResponse } from "next/server";

// export const runtime = "edge";

// // Create OpenAI client
// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function POST(req: Request) {
//   try {
//     const { messages } = await req.json();

//     // Your custom system instruction (the prompt)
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

//     // Inject system message
//     const finalMessages = [
//       { role: "system", content: systemPrompt },
//       ...messages,
//     ];

//     // Stream AI response
//     const result = await streamText({
//       model: "gpt-4o-mini",
//       messages: finalMessages,
//       system: systemPrompt,
//     });
//  return  result.toTextStreamResponse();

//   } catch (error: any) {
//     console.error("AI API error:", error);

//     return NextResponse.json(
//       {
//         name: error?.name ?? "UnknownError",
//         message: error?.message ?? "Unexpected error",
//       },
//       { status: 500 }
//     );
//   }
// }

 


 


//  import OpenAI from "openai";
// import { NextResponse } from "next/server";
// export const runtime = "edge";

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function POST(req: Request) {
//   try {
//     const { messages } = await req.json();

//     const systemPrompt = `
//      Create a list of three open-ended and engaging questions, 
//        formatted as a single string. Each question must be separated by " || ".
      
//        The questions are for an anonymous social messaging platform (like Qooh.me),
//        suitable for all types of users. Avoid sensitive or personal topics. 
//        Ask friendly, universal, curiosity-sparking questions.

//        Example Output:
//        What's a hobby you recently started? ||
//        If you could have dinner with any historical figure, who would it be? ||
//        What's a simple thing that makes you happy?

//        Make sure the questions create warmth, curiosity, and positive energy.
//     `;

//     const finalMessages = [
//       { role: "system", content: systemPrompt },
//       ...messages,
//     ];

//     const response = await client.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: finalMessages,
//       max_tokens: 200,  
//     });
//     const text = response.choices[0].message?.content ?? "";

//     return NextResponse.json({ text });
//   } catch (error: any) {     
//      if(error instanceof OpenAI.APIError){
//         const {name,status,headers,message} = error;
//         return NextResponse.json({
//             name,
//             status,
//             headers,
//             message
//         },{status})

//     }else{
//        console.log("An unexpected error occurred:",error) 
//        throw error;
//     }
//    }
  
// }


 
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Gemini SDK works on Edge runtime
export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { message: "GEMINI_API_KEY is missing" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    // 1. Define the System Prompt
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

    // 2. Configure the Model
    // We use 'gemini-1.5-flash' because it is fast, free, and smart (comparable to gpt-4o-mini)
    // const model = genAI.getGenerativeModel({
    //   model: "gemini-1.5-flash",
    //   systemInstruction: systemPrompt, // Gemini handles system prompts here
    // });
    const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash", // <--- Use the latest, recommended model
  systemInstruction: systemPrompt,
});

    // 3. Convert OpenAI Message Format to Gemini Format
    // OpenAI uses: { role: "user", content: "text" }
    // Gemini uses: { role: "user", parts: [{ text: "text" }] }
    // Note: Gemini roles are strictly "user" or "model" (instead of "assistant")
    const validHistory = messages
      .filter((msg: any) => msg.role !== "system") // Remove old system messages if any
      .map((msg: any) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

    // 4. Generate Content
    // If there is chat history, we use startChat. If it's a single prompt, we could use generateContent.
    // Assuming 'messages' contains the history + the latest user prompt at the end.
    
    let text = "";

    if (validHistory.length > 0) {
      // Extract the last message (the new prompt) from the history
      const lastMessage = validHistory[validHistory.length - 1].parts[0].text;
      
      // Get previous history (everything except the last message)
      const previousHistory = validHistory.slice(0, -1);

      const chat = model.startChat({
        history: previousHistory,
      });

      const result = await chat.sendMessage(lastMessage);
      text = result.response.text();
    } else {
      // Fallback if no messages were sent, just trigger the system prompt
      const result = await model.generateContent("Generate the questions please.");
      text = result.response.text();
    }

    return NextResponse.json({ text });

  } catch (error: any) {
    console.error("Gemini API Error:", error);

    // Google Generative AI errors are structured differently than OpenAI's
    // We return a generic error structure similar to your previous one
    return NextResponse.json(
      {
        name: "GeminiError",
        status: 500,
        message: error.message || "An error occurred with Google Gemini",
      },
      { status: 500 }
    );
  }
}