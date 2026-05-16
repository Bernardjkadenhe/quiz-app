export type Category = 
  | 'geography' 
  | 'history' 
  | 'culture' 
  | 'wealth' 
  | 'facts' 
  | 'general' 
  | 'science' 
  | 'architecture' 
  | 'politics' 
  | 'legal' 
  | 'sports' 
  | 'current' 
  | 'landmarks';

export interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: Question[];
  xpReward: number;
}

export interface Landmark {
  id: string;
  name: string;
  description: string;
  country: string;
  category: string;
  location: {
    lat: number;
    lng: number;
  };
  imagePrompt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  xp: number;
  completedQuizzes: Record<string, number>; // quizId -> score (0-100)
  discoveredLandmarks: string[]; // landmark IDs
}
