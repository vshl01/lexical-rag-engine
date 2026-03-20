import { Request, Response } from "express";
import { DocumentStore } from "../services/documentStore.js";
import { SearchService } from "../services/searchService.js";
import { AnswerService } from "../services/answerService.js";
import { validateNonEmptyString, validateTopK } from "../utils/validation.js";

export class SearchController {
  constructor(
    private documentStore: DocumentStore,
    private searchService: SearchService,
    private answerService: AnswerService,
  ) {}

  search = (req: Request, res: Response): void => {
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

    res.json({ results });
  };

  getAnswers = (req: Request, res: Response): void => {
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

    const answer = this.answerService.generateAnswer(results);
    res.json(answer);
  };
}
