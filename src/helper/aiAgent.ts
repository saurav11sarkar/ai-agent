// import Groq from "groq-sdk";
// import config from "../config";

// const groq = new Groq({ apiKey: config.ai_agent });
// const getGroqChatCompletion = async (data: any) => {
//   const messages = [
//     {
//       role: "system",
//       content: `You are saurav!! Current time is ${new Date().toISOString()}`,
//     },
//   ];

//   messages.push({
//     role: "user",
//     content: data,
//   });

//   const completions = await groq.chat.completions.create({
//     messages: messages,
//     model: "llama-3.3-70b-versatile",
//     tools: [
//       {
//         type: "function",
//         function: {
//           name: "getTotalExpence",
//           description: "Get total expence from date to date",
//           parameters: {
//             type: "object",
//             properties: {
//               from: {
//                 type: "string",
//                 description: "from date",
//               },
//               to: {
//                 type: "string",
//                 description: "to date",
//               },
//             },
//             required: ["from", "to"],
//           },
//         },
//       },
//     ],
//   });
//   //   return completions?.choices[0]?.message?.content;

//   messages.push(completions?.choices[0]?.message);

//   const toolCall = completions?.choices[0]?.message.tool_calls;

//   if (!toolCall) {
//     return completions?.choices[0]?.message?.content;
//   }

//   for (const tool of toolCall) {
//     const functionName = tool.function.name;
//     const functionArgs = JSON.parse(tool.function.arguments);

//     let result = null;
//     if (functionName === "getTotalExpence") {
//       result = getTotalExpence(functionArgs);
//       //   return result;
//     }

//     const completions2 = await groq.chat.completions.create({
//       messages: messages,
//       model: "llama-3.3-70b-versatile",

//       tools: [
//         {
//           type: "function",
//           function: {
//             name: "getTotalExpence",
//             description: "Get total expence from date to date",
//             parameters: {
//               type: "object",
//               properties: {
//                 from: {
//                   type: "string",
//                   description: "from date",
//                 },
//                 to: {
//                   type: "string",
//                   description: "to date",
//                 },
//               },
//               required: ["from", "to"],
//             },
//           },
//         },
//       ],
//     });

//     // return completions2?.choices[0]?.message?.content;
//     return messages;
//   }
// };

// const getTotalExpence = ({ from, to }: { from: string; to: string }) => {
//   console.log("callint getTotalExpence tool");

//   return 1000;
// };

// export default getGroqChatCompletion;

// ====================================================
// import Groq from "groq-sdk";
// import config from "../config";

// const groq = new Groq({ apiKey: config.ai_agent });

// const getGroqChatCompletion = async (data: any) => {
//   const messages: any[] = [
//     {
//       role: "system",
//       content: `You are saurav!! Current time is ${new Date().toISOString()}`,
//     },
//     {
//       role: "user",
//       content: data,
//     },
//   ];

//   // 1️⃣ First call → LLM may request a tool
//   const completion = await groq.chat.completions.create({
//     model: "llama-3.3-70b-versatile",
//     messages,
//     tools: [
//       {
//         type: "function",
//         function: {
//           name: "getTotalExpence",
//           description: "Get total expense from date to date",
//           parameters: {
//             type: "object",
//             properties: {
//               from: { type: "string" },
//               to: { type: "string" },
//             },
//             required: ["from", "to"],
//           },
//         },
//       },
//     ],
//   });

//   const assistantMessage = completion?.choices[0]?.message;
//   messages.push(assistantMessage);

//   const toolCall = assistantMessage?.tool_calls?.[0];
//   if (!toolCall) {
//     // No tool call → final answer
//     return assistantMessage?.content;
//   }

//   // 2️⃣ Execute Tool Function
//   const args = JSON.parse(toolCall.function.arguments);
//   const toolResult = getTotalExpence(args);

//   messages.push({
//     role: "tool",
//     tool_call_id: toolCall.id,
//     content: JSON.stringify(toolResult),
//   });

//   // 3️⃣ Second call → LLM final response
//   const completion2 = await groq.chat.completions.create({
//     model: "llama-3.3-70b-versatile",
//     messages,
//   });

//   return completion2?.choices[0]?.message?.content;
// };

// // Tool Implementation
// const getTotalExpence = ({ from, to }: { from: string; to: string }) => {
//   console.log("calling getTotalExpence tool", { from, to });
//   return "1000 Taka";
// };

// export default getGroqChatCompletion;

// =========================================
import Groq from "groq-sdk";
import config from "../config";

const groq = new Groq({ apiKey: config.ai_agent });

// All tools go here
const tools: Record<string, Function> = {
  getTotalExpence: ({ from, to }: { from: string; to: string }) => {
    return { total: "1000 Taka", from, to };
  },

  getCurrentTimeAndDate: ({ country }: { country: string }) => {
    try {
      const time = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Dhaka",
      });
      return { country, time };
    } catch {
      return { country, time: "Unable to get time" };
    }
  },
};

// Main AI function
export const getGroqChatCompletion = async (userInput: string) => {
  const messages: any[] = [
    {
      role: "system",
      content: "You are a helpful assistant. Answer user queries safely.",
    },
    { role: "user", content: userInput },
  ];

  try {
    while (true) {
      const completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages,
        tools: Object.keys(tools).map((name) => ({
          type: "function",
          function: {
            name,
            description: `Tool: ${name}`,
            parameters: {
              type: "object",
              properties: {
                from: { type: "string" },
                to: { type: "string" },
                country: { type: "string" },
              },
            },
          },
        })),
      });

      const msg = completion?.choices[0]?.message;
      messages.push(msg);

      const toolCall = msg?.tool_calls?.[0];

      // No tool call → return AI answer
      if (!toolCall) return msg?.content;

      // Execute tool safely
      let args: any = {};
      try {
        args = JSON.parse(toolCall.function.arguments);
      } catch {
        messages.push({
          role: "assistant",
          content: "Could not parse tool arguments. Ignoring tool.",
        });
        return msg.content; // fallback to normal AI response
      }

      const toolFn = tools[toolCall.function.name];
      if (!toolFn) {
        messages.push({
          role: "assistant",
          content: `Tool "${toolCall.function.name}" not found. Ignoring tool.`,
        });
        return msg.content; // fallback
      }

      // Run tool
      let result: any;
      try {
        result = toolFn(args);
      } catch (err: any) {
        messages.push({
          role: "assistant",
          content: `Tool "${toolCall.function.name}" failed: ${err.message}`,
        });
        return msg.content; // fallback
      }

      // Push tool result
      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify(result),
      });
    }
  } catch (error: any) {
    return `AI agent error: ${error.message || error}`;
  }
};
