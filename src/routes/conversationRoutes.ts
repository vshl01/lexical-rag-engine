import { Router } from "express";
import { ConversationController } from "../controllers/conversationController.js";

export function createConversationRoutes(
  conversationController: ConversationController,
): Router {
  const router = Router();

  router.post("/conversations", conversationController.createConversation);
  router.get("/conversations/:id", conversationController.getConversation);
  router.post("/conversations/:id/messages", conversationController.addMessage);

  return router;
}
