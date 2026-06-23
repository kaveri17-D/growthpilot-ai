// types/index.ts

export interface Workspace {
  id: string;
  name: string;
  owner_id: string | null;
  plan: 'starter' | 'growth' | 'professional' | 'agency' | 'enterprise';
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  workspace_id: string | null;
  full_name: string | null;
  email: string | null;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface Website {
  id: string;
  workspace_id: string;
  url: string;
  business_summary: string | null;
  services: { name: string; description: string }[];
  target_audience: string | null;
  location: string | null;
  scraped_at: string;
  updated_at: string;
}

export interface SeoReport {
  id: string;
  website_id: string;
  seo_score: number;
  meta_title_suggestions: string[];
  meta_description_suggestions: string[];
  keywords: { keyword: string; volume: number; trafficOpportunity: number; rankingOpportunity: string }[];
  long_tail_keywords: string[];
  blog_opportunities: { title: string; targetKeyword: string; revenueImpact: string }[];
  competitor_keywords: { keyword: string; competitor: string; gapLevel: string }[];
  created_at: string;
  updated_at: string;
}

export interface AeoReport {
  id: string;
  website_id: string;
  aeo_score: number;
  ai_search_visibility_score: number;
  faq_database: { question: string; answer: string }[];
  answer_snippets: string[];
  schema_recommendations: { type: string; purpose: string; difficulty: string }[];
  created_at: string;
  updated_at: string;
}

export interface ContentCalendarItem {
  id: string;
  website_id: string;
  day_number: number;
  post_topic: string;
  caption: string | null;
  cta: string | null;
  hashtags: string[];
  best_posting_time: string | null;
  platform: 'instagram' | 'facebook';
  type: 'post' | 'reel' | 'story';
  created_at: string;
  updated_at: string;
}

export interface BlogIdea {
  id: string;
  website_id: string;
  title: string;
  summary: string | null;
  target_keyword: string | null;
  created_at: string;
  updated_at: string;
}

export interface SocialPost {
  id: string;
  website_id: string;
  platform: string;
  headline: string | null;
  visual_idea: string | null;
  caption: string | null;
  cta: string | null;
  status: 'draft' | 'scheduled' | 'published';
  scheduled_date: string | null;
  scheduled_time: string | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
  predictedReach?: number;
  predictedEngagement?: number;
  audioSuggestion?: string;
}

export interface Inquiry {
  id: string;
  workspace_id: string;
  platform: 'instagram' | 'facebook';
  customer_name: string | null;
  message: string | null;
  ai_reply: string | null;
  reply_confidence_score: number;
  lead_intent_score: number;
  created_at: string;
  updated_at: string;
}

export interface Lead {
  id: string;
  workspace_id: string;
  inquiry_id: string | null;
  name: string | null;
  message: string | null;
  platform: string | null;
  status: 'new' | 'interested' | 'hot_lead' | 'booked';
  timestamp: string;
  updated_at: string;
}

export interface AnalyticsSnapshot {
  id: string;
  workspace_id: string;
  seo_score: number;
  aeo_score: number;
  posts_generated: number;
  scheduled_posts: number;
  leads_generated: number;
  ai_replies_sent: number;
  snapshot_date: string;
  created_at: string;
}
