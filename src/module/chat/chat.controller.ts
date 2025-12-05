
import catchAsycn from "../../utils/catchAsycn";
import sendResponse from "../../utils/sendResponse";
import { chatWithUserData, getUserChatHistory, deleteUserChatHistory } from "./chat.service";

export const chatWithUser = catchAsycn(async (req, res) => {
  const { message } = req.body;
  const userId = req.params.userId;

  const result = await chatWithUserData(userId!, message);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "AI Response generated successfully",
    data: result,
  });
});

export const getChatHistory = catchAsycn(async (req, res) => {
  const userId = req.params.userId;
  
  const result = await getUserChatHistory(userId!);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Chat history fetched successfully",
    data: result,
  });
});

export const deleteChatHistory = catchAsycn(async (req, res) => {
  const userId = req.params.userId;
  
  const result = await deleteUserChatHistory(userId!);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Chat history deleted successfully",
    data: result,
  });
});