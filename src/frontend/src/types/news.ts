export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  author: string;
  authorAvatar: string;
  timestamp: string;
  readTime: string;
  imageUrl: string;
  badge?: "BREAKING" | "EXCLUSIVE" | "LIVE";
  featured?: boolean;
  tags?: string[];
}

export interface ColumnistCard {
  id: string;
  name: string;
  avatar: string;
  title: string;
  excerpt: string;
  category: string;
}

export interface ShowScheduleItem {
  time: string;
  title: string;
  host: string;
  isLive?: boolean;
}

export interface VideoClip {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  timestamp: string;
}

export type NewsCategory =
  | "Politics"
  | "Business"
  | "Sports"
  | "Tech"
  | "Entertainment"
  | "World"
  | "India"
  | "Opinion";
