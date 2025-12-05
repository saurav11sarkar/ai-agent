import Groq from "groq-sdk";
import config from "../config";

const groq = new Groq({ apiKey: config.ai_agent });

// const getChatCompletion = async (data: string) => {
//   const messages: Groq.Chat.Completions.ChatCompletionMessageParam[] = [
//     {
//       role: "system",
//       content: `You are saurav!! Current time is ${new Date().toISOString()}`,
//     },
//     {
//       role: "user",
//       content: data,
//     },
//   ];

//   const completion = await groq.chat.completions.create({
//     model: "llama-3.3-70b-versatile",
//     messages,
//   });

//   return completion?.choices?.[0]?.message?.content || "";
// };

// export default getChatCompletion;


const getChatCompletion = async (
  messages: Groq.Chat.Completions.ChatCompletionMessageParam[]
) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages,
  });

  return completion?.choices?.[0]?.message?.content || "";
};

export default getChatCompletion;