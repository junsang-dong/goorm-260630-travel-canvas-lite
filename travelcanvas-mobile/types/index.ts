export interface Story {
  id: string;
  title: string;
  content: string;
  country: string;
  city: string;
  place: string;
  mood: string;
  summary: string;
  hashtags: string[];
  heroImage: string;
  heroImageThumb: string;
  heroImageAlt: string;
  createdAt: string;
}

export interface AIAnalysis {
  country: string;
  city: string;
  place: string;
  mood: string;
  keywords: string[];
  hashtags: string[];
  summary: string;
  searchQuery: string;
}

export interface UnsplashPhoto {
  id: string;
  urls: {
    regular: string;
    thumb: string;
    small: string;
  };
  alt_description: string | null;
  user: {
    name: string;
  };
}
