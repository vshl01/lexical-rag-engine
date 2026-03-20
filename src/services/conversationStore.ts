import {
  Conversation,
  Message,
  Citation,
  CreateConversationInput,
} from "../types/index.js";

export class ConversationStore {
  private conversations = new Map<string, Conversation>();
  private convIdCounter = 1;
  private msgIdCounter = 1;

  createConversation(input: CreateConversationInput): Conversation {
    const id = String(this.convIdCounter++);
    const conv: Conversation = {
      id,
      name: input.name,
      messages: [],
    };

    this.conversations.set(id, conv);
    return conv;
  }

  getConversation(id: string): Conversation | undefined {
    return this.conversations.get(id);
  }

  addMessages(
    conversationId: string,
    userContent: string,
    assistantContent: string,
    citations: Citation[],
  ): { userMessage: Message; assistantMessage: Message } | null {
    const conv = this.conversations.get(conversationId);
    if (!conv) {
      return null;
    }

    const now = new Date().toISOString();

    const userMessage: Message = {
      id: String(this.msgIdCounter++),
      role: "user",
      content: userContent,
      createdAt: now,
    };

    const assistantMessage: Message = {
      id: String(this.msgIdCounter++),
      role: "assistant",
      content: assistantContent,
      createdAt: new Date().toISOString(),
      citations,
    };

    conv.messages.push(userMessage, assistantMessage);

    return { userMessage, assistantMessage };
  }
}
