import express from "express";
import { userRouter } from "../module/user/user.routes";
const router = express.Router();

const rootRouter = [{ path: "/user", name: userRouter }];

rootRouter.forEach((route) => router.use(route.path, route.name));

export default router;
