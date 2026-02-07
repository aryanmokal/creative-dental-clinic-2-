
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface MakeoverItem {
  id: string;
  before: string;
  after: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
