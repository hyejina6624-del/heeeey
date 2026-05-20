export interface Task {
  id: string;
  title: string;
  project: string;
  status: 'In Progress' | 'Completed' | 'Review';
  dueDate: string;
  value: number;
}

export interface ActivityLog {
  id: string;
  time: string;
  title: string;
  category: string;
  type: 'invoice' | 'task' | 'milestone' | 'client';
}

export interface ClientBranding {
  accentColor: string;
  lightMode: boolean;
  logoType: 'star' | 'bolt' | 'diamond' | 'feather';
  logoText: string;
  hideWatermark: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  category: 'Developer' | 'Designer' | 'Agency';
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
