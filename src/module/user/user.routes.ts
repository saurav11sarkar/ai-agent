import express from "express";
import { userController } from "./user.controller";

const router = express.Router();

// router.post("/", userController.chatAiAgent);
router.post("/", userController.createUser);
router.get("/", userController.allUser);
router.get("/:id", userController.singleUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

export const userRouter = router;
