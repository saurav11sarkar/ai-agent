import express from "express";
import {
  chatWithUser,
  getChatHistory,
  deleteChatHistory,
} from "./chat.controller";

const router = express.Router();

router.post("/:userId", chatWithUser);
router.get("/:userId/history", getChatHistory);
router.delete("/:userId/history", deleteChatHistory);

export const chatRouter = router;
