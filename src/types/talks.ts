export const TALK_LANGUAGES = ['English', 'Spanish'] as const;
export type TalkLanguage = (typeof TALK_LANGUAGES)[number];

export interface Talk {
  id: string;
  title: string;
  url: string;
  duration: number;
  topics: string[];
  speakers: string[];
  description: string;
  core_topic: string;
  notes?: string;  // Optional field for rich text notes
  year?: number;  // Optional field for the talk's year
  conference_name?: string;  // Optional field for conference name
  format?: 'talk' | 'podcast' | 'article';
  language: TalkLanguage;  // Spoken language, required (src/talksData.test.ts checks the data)
  blog_url?: string;
  registered_at?: string;  // Optional field for when the talk was added to the collection
  rating?: number;  // Optional field for talk rating (1-5 stars)
}