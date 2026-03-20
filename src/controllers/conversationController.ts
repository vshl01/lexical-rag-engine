import { Request, Response } from "express";
import { ConversationStore } from "../services/conversationStore.js";
import { DocumentStore } from "../services/documentStore.js";
import { SearchService } from "../services/searchService.js";
import { AnswerService } from "../services/answerService.js";
import { validateNonEmptyString, validateTopK } from "../utils/validation.js";

export class ConversationController {
  constructor(
    private conversationStore: ConversationStore,
    private documentStore: DocumentStore,
    private searchService: SearchService,
    private answerService: AnswerService,
  ) {}

  createConversation = (req: Request, res: Response): void => {
    const { name } = req.body;

    const nameError = validateNonEmptyString(name, "name");
    if (nameError) {
      res.status(400).json({ error: nameError });
      return;
    }

    const conv = this.conversationStore.createConversation({ name });
    res.status(201).json(conv);
  };

  getConversation = (req: Request, res: Response): void => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const conv = this.conversationStore.getConversation(id);
    if (!conv) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }
    res.json(conv);
  };

  addMessage = (req: Request, res: Response): void => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const conv = this.conversationStore.getConversation(id);
    if (!conv) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }

    const { query, topK, tag } = req.body;

    const queryError = validateNonEmptyString(query, "query");
    if (queryError) {
      res.status(400).json({ error: queryError });
      return;
    }

    const topKError = validateTopK(topK);
    if (topKError) {
      res.status(400).json({ error: topKError });
      return;
    }

    const k = topK !== undefined ? topK : 3;
    const documents = this.documentStore.getAllDocuments();
    const results = this.searchService.searchDocuments(
      documents,
      query,
      k,
      tag,
    );

    if (results === null) {
      res.status(400).json({ error: "Query produced no valid tokens" });
      return;
    }

    const answerResponse = this.answerService.generateAnswer(results);
    const messages = this.conversationStore.addMessages(
      id,
      query,
      answerResponse.answer,
      answerResponse.citations,
    );

    if (!messages) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }

    res.status(201).json({
      userMessage: messages.userMessage,
      assistantMessage: messages.assistantMessage,
      citations: answerResponse.citations,
    });
  };
}
