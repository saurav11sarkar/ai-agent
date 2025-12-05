import type { Types } from "mongoose";

export interface IChat {
  user: Types.ObjectId;
  role: "user" | "assistant";
  message: string;
}
