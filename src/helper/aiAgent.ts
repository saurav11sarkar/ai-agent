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
// import Groq from "groq-sdk";
// import config from "../config";

// const groq = new Groq({ apiKey: config.ai_agent });

// // All tools go here
// const tools: Record<string, Function> = {
//   getTotalExpence: ({ from, to }: { from: string; to: string }) => {
//     return { total: "1000 Taka", from, to };
//   },

//   getCurrentTimeAndDate: ({ country }: { country: string }) => {
//     try {
//       const time = new Date().toLocaleString("en-US", {
//         timeZone: "Asia/Dhaka",
//       });
//       return { country, time };
//     } catch {
//       return { country, time: "Unable to get time" };
//     }
//   },
// };

// // Main AI function
// export const getGroqChatCompletion = async (userInput: string) => {
//   const messages: any[] = [
//     {
//       role: "system",
//       content: "You are a helpful assistant. Answer user queries safely.",
//     },
//     { role: "user", content: userInput },
//   ];

//   try {
//     while (true) {
//       const completion = await groq.chat.completions.create({
//         model: "llama-3.3-70b-versatile",
//         messages,
//         tools: Object.keys(tools).map((name) => ({
//           type: "function",
//           function: {
//             name,
//             description: `Tool: ${name}`,
//             parameters: {
//               type: "object",
//               properties: {
//                 from: { type: "string" },
//                 to: { type: "string" },
//                 country: { type: "string" },
//               },
//             },
//           },
//         })),
//       });

//       const msg = completion?.choices[0]?.message;
//       messages.push(msg);

//       const toolCall = msg?.tool_calls?.[0];

//       // No tool call → return AI answer
//       if (!toolCall) return msg?.content;

//       // Execute tool safely
//       let args: any = {};
//       try {
//         args = JSON.parse(toolCall.function.arguments);
//       } catch {
//         messages.push({
//           role: "assistant",
//           content: "Could not parse tool arguments. Ignoring tool.",
//         });
//         return msg.content; // fallback to normal AI response
//       }

//       const toolFn = tools[toolCall.function.name];
//       if (!toolFn) {
//         messages.push({
//           role: "assistant",
//           content: `Tool "${toolCall.function.name}" not found. Ignoring tool.`,
//         });
//         return msg.content; // fallback
//       }

//       // Run tool
//       let result: any;
//       try {
//         result = toolFn(args);
//       } catch (err: any) {
//         messages.push({
//           role: "assistant",
//           content: `Tool "${toolCall.function.name}" failed: ${err.message}`,
//         });
//         return msg.content; // fallback
//       }

//       // Push tool result
//       messages.push({
//         role: "tool",
//         tool_call_id: toolCall.id,
//         content: JSON.stringify(result),
//       });
//     }
//   } catch (error: any) {
//     return `AI agent error: ${error.message || error}`;
//   }
// };

// =====================================================
import Groq from "groq-sdk";
import config from "../config";

const expenseDB: any = [];
const incomeDB: any = [];

const groq = new Groq({ apiKey: config.ai_agent });

// For API usage - single message handling
export async function getGroqChatCompletion(userMessage: string) {
  const messages: any[] = [
    {
      role: "system",
      content: `You are Josh, a personal finance assistant. Your task is to assist user with their expenses, balances and financial planning.
            You have access to following tools:
            1. getTotalExpense({from, to}): string // Get total expense for a time period.
            2. addExpense({name, amount}): string // Add new expense to the expense database.
            3. addIncome({name, amount}): string // Add new income to income database.
            4. getMoneyBalance(): string // Get remaining money balance from database.

            current datetime: ${new Date().toUTCString()}`,
    },
    {
      role: "user",
      content: userMessage,
    },
  ];

  // Agent loop for tool calls
  while (true) {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      tools: [
        {
          type: "function",
          function: {
            name: "getTotalExpense",
            description: "Get total expense from date to date.",
            parameters: {
              type: "object",
              properties: {
                from: {
                  type: "string",
                  description: "From date to get the expense.",
                },
                to: {
                  type: "string",
                  description: "To date to get the expense.",
                },
              },
            },
          },
        },
        {
          type: "function",
          function: {
            name: "addExpense",
            description: "Add new expense entry to the expense database.",
            parameters: {
              type: "object",
              properties: {
                name: {
                  type: "string",
                  description: "Name of the expense. e.g., Bought an iphone",
                },
                amount: {
                  type: "string",
                  description: "Amount of the expense.",
                },
              },
            },
          },
        },
        {
          type: "function",
          function: {
            name: "addIncome",
            description: "Add new income entry to income database",
            parameters: {
              type: "object",
              properties: {
                name: {
                  type: "string",
                  description: "Name of the income. e.g., Got salary",
                },
                amount: {
                  type: "string",
                  description: "Amount of the income.",
                },
              },
            },
          },
        },
        {
          type: "function",
          function: {
            name: "getMoneyBalance",
            description: "Get remaining money balance from database.",
          },
        },
      ],
    });

    const assistantMessage = completion?.choices[0]?.message;

    if (!assistantMessage) {
      throw new Error("No response received from AI");
    }

    messages.push(assistantMessage);

    const toolCalls = assistantMessage.tool_calls;

    // If no tool calls, return the final response
    if (!toolCalls) {
      return assistantMessage.content;
    }

    // Process tool calls
    for (const tool of toolCalls) {
      const functionName = tool.function.name;
      const functionArgs = tool.function.arguments;

      let result = "";
      if (functionName === "getTotalExpense") {
        result = getTotalExpense(JSON.parse(functionArgs));
      } else if (functionName === "addExpense") {
        result = addExpense(JSON.parse(functionArgs));
      } else if (functionName === "addIncome") {
        result = addIncome(JSON.parse(functionArgs));
      } else if (functionName === "getMoneyBalance") {
        result = getMoneyBalance();
      }

      messages.push({
        role: "tool",
        tool_call_id: tool.id,
        content: result,
      });
    }
  }
}

/**
 * Get total expense
 */
function getTotalExpense({ from, to }: { from: string; to: string }) {
  const expense = expenseDB.reduce((acc: any, item: any) => {
    return acc + item.amount;
  }, 0);
  return `${expense} INR`;
}

function addExpense({ name, amount }: { name: string; amount: number }) {
  expenseDB.push({ name, amount: Number(amount) });
  return "Added to the database.";
}

function addIncome({ name, amount }: { name: string; amount: number }) {
  incomeDB.push({ name, amount: Number(amount) });
  return "Added to the income database.";
}

function getMoneyBalance() {
  const totalIncome = incomeDB.reduce(
    (acc: any, item: any) => acc + item.amount,
    0
  );
  const totalExpense = expenseDB.reduce(
    (acc: any, item: any) => acc + item.amount,
    0
  );

  return `${totalIncome - totalExpense} INR`;
}
