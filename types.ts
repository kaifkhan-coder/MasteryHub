export interface Sport {
  id: string;
  name: string;
  category: 'Martial Arts' | 'Team Sports' | 'Outdoor Games';
  description: string;
  history: string;
  basicMoves: string[];
  imageUrl: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  imageUrl?: string; // If the model returns a generated image
  isThinking?: boolean;
}

export enum ViewState {
  HOME = 'HOME',
  DETAIL = 'DETAIL',
}