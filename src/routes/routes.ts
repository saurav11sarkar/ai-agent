import express from "express";
import { userRouter } from "../module/user/user.routes";
import { chatRouter } from "../module/chat/chat.router";
const router = express.Router();

const rootRouter = [
  { path: "/user", name: userRouter },
  { path: "/chat", name: chatRouter },
];

rootRouter.forEach((route) => router.use(route.path, route.name));

export default router;
