
import catchAsycn from "../../utils/catchAsycn";
import sendResponse from "../../utils/sendResponse";
import { userService } from "./user.service";

const chatAiAgent = catchAsycn(async (req, res) => {
  const { message } = req.body;
  const result = await userService.chatAiAgent(message);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Chat AI Agent Response",
    data: result,
  });
});

export const userController = {
  chatAiAgent,
};
