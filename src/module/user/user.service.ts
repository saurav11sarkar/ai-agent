import { getGroqChatCompletion } from "../../helper/aiAgent";

const chatAiAgent = async (prompt: string) => {
  const result = await getGroqChatCompletion(prompt);
  if (!result) throw new Error("AI agent returned empty response");
  return result;
};

export const userService = {
  chatAiAgent,
};
