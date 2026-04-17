export type Level = 'primary' | 'middle' | 'high';

export type Grade = 
  | '1ap' | '2ap' | '3ap' | '4ap' | '5ap' 
  | '1am' | '2am' | '3am' | '4am' 
  | '1as' | '2as' | '3as';

export type ResourceType = 'exam' | 'lesson' | 'exercise' | 'summary';

export type Trimester = 1 | 2 | 3;

export interface Resource {
  id: string;
  title: string;
  description?: string;
  level: Level;
  grade: Grade;
  subject: string;
  trimester: Trimester;
  type: ResourceType;
  fileUrl: string; // Google Drive link
  createdAt: string;
  updatedAt: string;
  authorId: string;
  views: number;
  downloads: number;
}

export interface Subject {
  id: string;
  name: string;
  icon?: string;
}
