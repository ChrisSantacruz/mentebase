export const PERSONALITY_TOTAL_QUESTIONS = 4;

export interface QAPair {
  question: string;
  answer: string;
}

export interface VideoRecommendation {
  videoId: string;
  title: string;
  url: string;
  thumbnail: string;
  reason: string;
}

export interface PersonalityResult {
  profileTitle: string;
  profileSummary: string;
  traits: string[];
  recommendations: VideoRecommendation[];
}

export type PersonalityApiResponse =
  | {
      status: "question";
      question: string;
      step: number;
      total: number;
    }
  | {
      status: "result";
      result: PersonalityResult;
    };
