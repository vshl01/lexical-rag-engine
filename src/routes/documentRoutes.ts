import { Router } from "express";
import { DocumentController } from "../controllers/documentController.js";

export function createDocumentRoutes(
  documentController: DocumentController,
): Router {
  const router = Router();

  router.post("/documents", documentController.createDocument);
  router.get("/documents/:id", documentController.getDocument);
  router.get("/documents/:id/history", documentController.getDocumentHistory);
  router.put("/documents/:id", documentController.updateDocument);

  return router;
}
