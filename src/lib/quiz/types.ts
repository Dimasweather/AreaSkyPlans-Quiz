export type CategoryId =
  | "tech"
  | "nature"
  | "weather"
  | "film"
  | "celebs"
  | "space"
  | "science"
  | "geo"
  | "sports"
  | "history";

export type Difficulty = "regular" | "big";

export type Question = {
  id: string;
  category: CategoryId;
  difficulty: Difficulty;
  prompt: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explain: string;
};

export type CategoryMeta = {
  id: CategoryId;
  name: string;
  blurb: string;
};
