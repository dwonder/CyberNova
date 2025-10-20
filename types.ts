import { ReactNode } from 'react';

export interface Service {
  icon: ReactNode;
  title: string;
  description:string;
}

export interface TeamMember {
  imageUrl: string;
  name: string;
  role: string;
  bio: string;
}

export interface CaseStudy {
  client: string;
  problem: string;
  solution: string;
  result: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  content: ReactNode;
}
