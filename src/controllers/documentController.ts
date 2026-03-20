import { Request, Response } from "express";
import { DocumentStore } from "../services/documentStore.js";
import { validateNonEmptyString, validateTags } from "../utils/validation.js";

export class DocumentController {
  constructor(private documentStore: DocumentStore) {}

  createDocument = (req: Request, res: Response): void => {
    const { title, content, tags } = req.body;

    const titleError = validateNonEmptyString(title, "title");
    if (titleError) {
      res.status(400).json({ error: titleError });
      return;
    }

    const contentError = validateNonEmptyString(content, "content");
    if (contentError) {
      res.status(400).json({ error: contentError });
      return;
    }

    const tagsError = validateTags(tags);
    if (tagsError) {
      res.status(400).json({ error: tagsError });
      return;
    }

    const doc = this.documentStore.createDocument({
      title,
      content,
      tags: tags || [],
    });

    res.status(201).json(doc);
  };

  getDocument = (req: Request, res: Response): void => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const doc = this.documentStore.getDocument(id);
    if (!doc) {
      res.status(404).json({ error: "Document not found" });
      return;
    }
    res.json(doc);
  };

  getDocumentHistory = (req: Request, res: Response): void => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const doc = this.documentStore.getDocument(id);
    if (!doc) {
      res.status(404).json({ error: "Document not found" });
      return;
    }

    const versions = this.documentStore.getDocumentHistory(id);
    res.json({ versions });
  };

  updateDocument = (req: Request, res: Response): void => {
    const { title, content, tags } = req.body;

    const titleError = validateNonEmptyString(title, "title");
    if (titleError) {
      res.status(400).json({ error: titleError });
      return;
    }

    const contentError = validateNonEmptyString(content, "content");
    if (contentError) {
      res.status(400).json({ error: contentError });
      return;
    }

    const tagsError = validateTags(tags);
    if (tagsError) {
      res.status(400).json({ error: tagsError });
      return;
    }

    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const doc = this.documentStore.updateDocument(id, {
      title,
      content,
      tags: tags || [],
    });

    if (!doc) {
      res.status(404).json({ error: "Document not found" });
      return;
    }

    res.json(doc);
  };
}
