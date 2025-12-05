import catchAsycn from "../../utils/catchAsycn";
import sendResponse from "../../utils/sendResponse";
import { userService } from "./user.service";

// const chatAiAgent = catchAsycn(async (req, res) => {
//   const { message } = req.body;
//   const result = await userService.chatAiAgent(message);

//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: "Chat AI Agent Response",
//     data: result,
//   });
// });

const createUser = catchAsycn(async (req, res) => {
  const result = await userService.createUser(req.body);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User Created Successfully",
    data: result,
  });
});
const allUser = catchAsycn(async (req, res) => {
  const result = await userService.allUser();

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "All User Fetched Successfully",
    data: result,
  });
});
const singleUser = catchAsycn(async (req, res) => {
  const result = await userService.singleUser(req.params.id!);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Single User Fetched Successfully",
    data: result,
  });
});
const updateUser = catchAsycn(async (req, res) => {
  const result = await userService.updateUser(req.params.id!, req.body);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User Updated Successfully",
    data: result,
  });
});
const deleteUser = catchAsycn(async (req, res) => {
  const result = await userService.deleteUser(req.params.id!);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User Deleted Successfully",
    data: result,
  });
});

export const userController = {
  // chatAiAgent,
  createUser,
  allUser,
  singleUser,
  updateUser,
  deleteUser,
};
