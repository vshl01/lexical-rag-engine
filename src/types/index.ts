export interface Document {
  id: string;
  title: string;
  content: string;
  tags: string[];
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentVersion {
  version: number;
  title: string;
  content: string;
  tags: string[];
  updatedAt: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  citations?: Citation[];
}

export interface Conversation {
  id: string;
  name: string;
  messages: Message[];
}

export interface Citation {
  rank: number;
  documentId: string;
  score: number;
  snippet: string;
}

export interface SearchResult {
  documentId: string;
  title: string;
  version: number;
  score: number;
  snippet: string;
  createdAt: string;
}

export interface CreateDocumentInput {
  title: string;
  content: string;
  tags?: string[];
}

export interface UpdateDocumentInput {
  title: string;
  content: string;
  tags?: string[];
}

export interface SearchQuery {
  query: string;
  topK?: number;
  tag?: string;
}

export interface CreateConversationInput {
  name: string;
}

export interface AddMessageInput {
  query: string;
  topK?: number;
  tag?: string;
}

export interface AnswerResponse {
  answer: string;
  citations: Citation[];
}

export interface MessageResponse {
  userMessage: Message;
  assistantMessage: Message;
  citations: Citation[];
}
