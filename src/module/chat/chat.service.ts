
import AppError from "../../error/appError";
import getChatCompletion from "../../helper/chart";
import Chat from "../chat/chat.model";
import User from "../user/user.model";
import Groq from "groq-sdk";

export const chatWithUserData = async (userId: string, userMessage: string) => {
  // User এর ডেটা ফেচ করুন
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError(404, "User not found");
  }

  // User এর পুরনো চ্যাট হিস্ট্রি ফেচ করুন
  const chatHistory = await Chat.find({ user: userId })
    .sort({ createdAt: 1 })
    .limit(20); // শেষের ২০টি মেসেজ

  // মেসেজেস array তৈরি করুন
  const messages: Groq.Chat.Completions.ChatCompletionMessageParam[] = [
    {
      role: "system",
      content: `You are an AI assistant. 
      User Information:
      - Name: ${user.name}
      - Email: ${user.email}
      - Role: ${user.role}
      - Account Created: ${user.createdAt}
      
      Current time: ${new Date().toISOString()}
      
      Be friendly and helpful. Use the user's name when appropriate.`,
    },
  ];

  // চ্যাট হিস্ট্রি যোগ করুন
  chatHistory.forEach((chat) => {
    messages.push({
      role: chat.role as "user" | "assistant",
      content: chat.message,
    });
  });

  // বর্তমান মেসেজ যোগ করুন
  messages.push({
    role: "user",
    content: userMessage,
  });

  // AI রেসপন্স পান
  const aiResponse = await getChatCompletion(messages);

  // ডাটাবেসে চ্যাট সেভ করুন
  const userChat = await Chat.create({
    user: userId,
    role: "user",
    message: userMessage,
  });

  const aiChat = await Chat.create({
    user: userId,
    role: "assistant",
    message: aiResponse,
  });

  return {
    response: aiResponse,
    chatId: aiChat._id,
    userInfo: {
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export const getUserChatHistory = async (userId: string) => {
  const chats = await Chat.find({ user: userId })
    .sort({ createdAt: -1 })
    .populate("user", "name email");

  return chats;
};

export const deleteUserChatHistory = async (userId: string) => {
  await Chat.deleteMany({ user: userId });
  return { message: "Chat history deleted successfully" };
};