import express, { Request, Response } from "express";
import { DocumentStore } from "./services/documentStore.js";
import { SearchService } from "./services/searchService.js";
import { ConversationStore } from "./services/conversationStore.js";
import { AnswerService } from "./services/answerService.js";
import { DocumentController } from "./controllers/documentController.js";
import { SearchController } from "./controllers/searchController.js";
import { ConversationController } from "./controllers/conversationController.js";
import { createDocumentRoutes } from "./routes/documentRoutes.js";
import { createSearchRoutes } from "./routes/searchRoutes.js";
import { createConversationRoutes } from "./routes/conversationRoutes.js";

// Initialize the Express app
const app = express();
app.use(express.json());

// Initialize services and stores
const documentStore = new DocumentStore();
const searchService = new SearchService();
const conversationStore = new ConversationStore();
const answerService = new AnswerService();

// Initialize controllers
const documentController = new DocumentController(documentStore);
const searchController = new SearchController(
  documentStore,
  searchService,
  answerService,
);
const conversationController = new ConversationController(
  conversationStore,
  documentStore,
  searchService,
  answerService,
);

// Health endpoint
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

// Register routes
app.use("/api", createDocumentRoutes(documentController));
app.use("/api", createSearchRoutes(searchController));
app.use("/api", createConversationRoutes(conversationController));

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
