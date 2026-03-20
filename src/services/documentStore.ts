import {
  Document,
  DocumentVersion,
  CreateDocumentInput,
  UpdateDocumentInput,
} from "../types/index.js";

export class DocumentStore {
  private documents = new Map<string, Document>();
  private documentHistory = new Map<string, DocumentVersion[]>();
  private docIdCounter = 1;

  createDocument(input: CreateDocumentInput): Document {
    const id = String(this.docIdCounter++);
    const now = new Date().toISOString();
    const validTags = input.tags || [];

    const doc: Document = {
      id,
      title: input.title,
      content: input.content,
      tags: validTags,
      version: 1,
      createdAt: now,
      updatedAt: now,
    };

    this.documents.set(id, doc);
    this.documentHistory.set(id, [
      {
        version: 1,
        title: input.title,
        content: input.content,
        tags: validTags,
        updatedAt: now,
      },
    ]);

    return doc;
  }

  getDocument(id: string): Document | undefined {
    return this.documents.get(id);
  }

  getDocumentHistory(id: string): DocumentVersion[] {
    return this.documentHistory.get(id) || [];
  }

  updateDocument(id: string, input: UpdateDocumentInput): Document | null {
    const doc = this.documents.get(id);
    if (!doc) {
      return null;
    }

    const now = new Date().toISOString();
    const validTags = input.tags || [];

    doc.title = input.title;
    doc.content = input.content;
    doc.tags = validTags;
    doc.version++;
    doc.updatedAt = now;

    const history = this.documentHistory.get(id) || [];
    history.push({
      version: doc.version,
      title: input.title,
      content: input.content,
      tags: validTags,
      updatedAt: now,
    });

    return doc;
  }

  getAllDocuments(): Document[] {
    return Array.from(this.documents.values());
  }
}
