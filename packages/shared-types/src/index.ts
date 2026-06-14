export interface Company {
  id: string;
  name: string;
  domain: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CompanySettings {
  id: string;
  companyId: string;
  widgetColor: string;
  welcomeMessage: string;
  fallbackMessage: string;
  confidenceThreshold: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface KnowledgeVersion {
  id: string;
  companyId: string;
  versionNumber: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface KnowledgeSource {
  id: string;
  companyId: string;
  versionId: string;
  fileName: string;
  fileSize: number;
  fileUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface KnowledgeChunk {
  id: string;
  sourceId: string;
  content: string;
  embedding: number[];
  tokenCount: number;
  createdAt: Date;
}

export interface FAQEntry {
  id: string;
  companyId: string;
  question: string;
  answer: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatSession {
  id: string;
  companyId: string;
  visitorId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: Date;
}

export interface ResponseCache {
  id: string;
  companyId: string;
  knowledgeVersionId: string;
  questionHash: string;
  answer: string;
  createdAt: Date;
}

export interface AuditLog {
  id: string;
  companyId: string;
  action: string;
  details: string;
  userId?: string;
  createdAt: Date;
}
