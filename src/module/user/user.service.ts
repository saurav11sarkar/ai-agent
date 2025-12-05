import AppError from "../../error/appError";
import getChatCompletion from "../../helper/chart";
import type { IUser } from "./user.interface";
import User from "./user.model";

// const chatAiAgent = async (prompt: string) => {
//   const result = await getChatCompletion(prompt);
//   if (!result) throw new AppError(400, "AI agent returned empty response");
//   return result;
// };

const createUser = async (payload: IUser) => {
  const user = await User.findOne({ email: payload.email });
  if (user) throw new AppError(400, "User already exists");
  const result = await User.create(payload);
  return result;
};
const allUser = async () => {
  const result = await User.find();
  return result;
};

const singleUser = async (id: string) => {
  const result = await User.findById(id);
  return result;
};

const updateUser = async (id: string, payload: Partial<IUser>) => {
  const result = await User.findByIdAndUpdate(id, payload, { new: true });
  return result;
};
const deleteUser = async (id: string) => {
  const result = await User.findByIdAndDelete(id);
  return result;
};

export const userService = {
  // chatAiAgent,
  createUser,
  allUser,
  singleUser,
  updateUser,
  deleteUser,
};
