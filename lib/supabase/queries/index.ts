// lib/supabase/queries/index.ts
import { supabase } from '../client';
import { 
  Workspace, Profile, Website, SeoReport, AeoReport, 
  ContentCalendarItem, BlogIdea, SocialPost, Inquiry, Lead, AnalyticsSnapshot 
} from '@/types';

// ==========================================
// IN-MEMORY STORE (FOR KEYLESS LOCAL TESTING)
// ==========================================

const DEFAULT_WORKSPACE_ID = 'work-1111-2222-3333-4444';
const DEFAULT_WEBSITE_ID = 'web-5555-6666-7777-8888';

let inMemoryWorkspaces: Workspace[] = [
  {
    id: DEFAULT_WORKSPACE_ID,
    name: 'Tadoba Pench Safari',
    owner_id: 'user-9999-8888-7777-6666',
    plan: 'growth',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let inMemoryProfiles: Profile[] = [
  {
    id: 'user-9999-8888-7777-6666',
    workspace_id: DEFAULT_WORKSPACE_ID,
    full_name: 'Tadoba Pench Admin',
    email: 'info@tadobapenchsafari.com',
    role: 'owner',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let inMemoryWebsites: Website[] = [
  {
    id: DEFAULT_WEBSITE_ID,
    workspace_id: DEFAULT_WORKSPACE_ID,
    url: 'https://www.tadobapenchsafari.com/',
    business_summary: 'Tadoba Pench Safari is a premier wildlife tourism operator in Maharashtra, offering seamless booking for Jeep safaris, luxury resort stays, and guided naturalist excursions in Tadoba Andhari Tiger Reserve and Pench National Park.',
    services: [
      { name: 'Jeep Safari Booking', description: 'Exclusive core and buffer zone safari bookings.' },
      { name: 'Resort Accommodation', description: 'Curated luxury wildlife resort packages.' },
      { name: 'Naturalist Guides', description: 'Expert wildlife tracking and photography assistance.' }
    ],
    target_audience: 'Wildlife enthusiasts, families, adventure seekers, and international tourists looking for tiger sightings.',
    location: 'Tadoba & Pench, Maharashtra, India',
    scraped_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let inMemorySeoReports: SeoReport[] = [
  {
    id: 'seo-1111',
    website_id: DEFAULT_WEBSITE_ID,
    seo_score: 73,
    meta_title_suggestions: [
      'Tadoba Safari Booking & Luxury Resorts | Tadoba Pench Safari',
      'Pench Jungle Safari Packages - Online Safari Booking'
    ],
    meta_description_suggestions: [
      'Book your jungle safaris at Tadoba Andhari Tiger Reserve. Get luxury resort bookings, jeep safaris, and experienced naturalist guides. Secure your tour today!',
      'Plan a weekend getaway from Nagpur with our custom Pench safari packages. Top-rated resorts, meals, and expert trackers included.'
    ],
    keywords: [
      { keyword: 'tadoba safari booking', volume: 8100, trafficOpportunity: 450, rankingOpportunity: 'High' },
      { keyword: 'pench safari booking', volume: 5400, trafficOpportunity: 300, rankingOpportunity: 'Medium' },
      { keyword: 'tadoba resorts', volume: 4400, trafficOpportunity: 220, rankingOpportunity: 'High' },
      { keyword: 'tadoba tiger safari', volume: 3200, trafficOpportunity: 180, rankingOpportunity: 'High' },
      { keyword: 'pench tiger safari', volume: 2900, trafficOpportunity: 160, rankingOpportunity: 'Medium' },
      { keyword: 'safari packages', volume: 2100, trafficOpportunity: 110, rankingOpportunity: 'High' },
      { keyword: 'best time to visit tadoba', volume: 1900, trafficOpportunity: 90, rankingOpportunity: 'Low' },
      { keyword: 'tadoba resorts cost', volume: 1500, trafficOpportunity: 80, rankingOpportunity: 'Medium' },
      { keyword: 'nagpur to tadoba', volume: 1200, trafficOpportunity: 60, rankingOpportunity: 'High' },
      { keyword: 'weekend safari trip', volume: 900, trafficOpportunity: 50, rankingOpportunity: 'Medium' }
    ],
    long_tail_keywords: [
      'best time to visit tadoba tiger reserve',
      'nagpur to tadoba safari package cost',
      'family packages for jungle safari in pench'
    ],
    blog_opportunities: [
      { title: 'The Ultimate Guide to Spotting Tigers in Tadoba', targetKeyword: 'tadoba tiger safari', revenueImpact: 'High' },
      { title: 'Pench vs Tadoba: Which Safari is Better?', targetKeyword: 'pench safari booking', revenueImpact: 'Medium' },
      { title: 'Top 5 Luxury Wildlife Resorts near Kolara Gate', targetKeyword: 'tadoba resorts', revenueImpact: 'High' }
    ],
    competitor_keywords: [
      { keyword: 'tadoba online ticket booking', competitor: 'Tadoba State Forest Board', gapLevel: 'Critical' },
      { keyword: 'wildlife resorts in pench', competitor: 'Pench Safari Camps', gapLevel: 'High' }
    ],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let inMemoryAeoReports: AeoReport[] = [
  {
    id: 'aeo-1111',
    website_id: DEFAULT_WEBSITE_ID,
    aeo_score: 68,
    ai_search_visibility_score: 62,
    faq_database: [
      { question: 'What is the best time to visit Tadoba?', answer: 'The best time to visit Tadoba is from October to June. Peak tiger sightings occur in the hot summer months of March, April, and May, while winter offers beautiful weather and birdwatching.' },
      { question: 'How do I book a Jeep Safari in Pench?', answer: 'Jeep safaris can be booked online in advance. You need to select your gate, safari slot (morning/evening), and upload government-issued ID documents for all travelers.' },
      { question: 'What is the cost of Tadoba safari booking?', answer: 'Tadoba safari booking costs depend on the zone (core vs buffer) and vehicle. A private Jeep safari starts around ₹6,500 - ₹8,500, which includes forest entry fees, gypsy hire, and guide fees.' },
      { question: 'Which resorts are recommended near Pench?', answer: 'Pench offers several eco-friendly resorts and luxury lodges close to the Turia and Karmajhiri gates. Popular options offer modern amenities, safari logistics assistance, and naturalists.' }
    ],
    answer_snippets: [
      'Tadoba Pench Safari offers custom packages including wildlife lodging, meals, permit acquisition, and private open gypsy safaris with seasoned guides.'
    ],
    schema_recommendations: [
      { type: 'FAQPage', purpose: 'Index responses for voice search.', difficulty: 'Easy' },
      { type: 'TouristAttraction', purpose: 'Increase rich search card eligibility.', difficulty: 'Medium' },
      { type: 'LocalBusiness', purpose: 'Secure Local Pack visibility.', difficulty: 'Easy' }
    ],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let inMemoryContentCalendar: ContentCalendarItem[] = [];

// Seed 30 day content calendar in-memory
for (let i = 1; i <= 30; i++) {
  const topics = [
    'Tiger tracking insights near Moharli Gate',
    'Tips for your first Indian wildlife safari',
    'Touring Tadoba: Buffer vs Core Zones explained',
    'Luxury room tour at Pench Wilderness Lodge',
    'Conservation efforts in Pench Tiger Reserve',
    'Top bird species to snap in Tadoba wetlands',
    'Nagpur to Tadoba: Perfect weekend itinerary'
  ];
  inMemoryContentCalendar.push({
    id: `cal-day-${i}`,
    website_id: DEFAULT_WEBSITE_ID,
    day_number: i,
    post_topic: topics[i % topics.length],
    caption: `🐯 PLANNING A SAFARI TRIP? 🐯\n\nHere is Day ${i} of our wildlife guide: ${topics[i % topics.length]}.\n\nPermits are limited and sell out months ahead. Don't risk missing out on tiger sightings!`,
    cta: 'Tap link in bio to secure your Jeep Safari & Lodging package today! 📲',
    hashtags: ['tadoba', 'pench', 'tigersafari', 'indiawildlife', 'growthpilot'],
    best_posting_time: i % 2 === 0 ? '08:00 AM' : '05:00 PM',
    platform: i % 2 === 0 ? 'instagram' : 'facebook',
    type: i % 3 === 0 ? 'reel' : i % 3 === 1 ? 'post' : 'story',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
}

let inMemoryBlogIdeas: BlogIdea[] = [
  {
    id: 'blog-1',
    website_id: DEFAULT_WEBSITE_ID,
    title: 'The Ultimate Guide to Spotting Tigers in Tadoba',
    summary: 'A deep-dive article outlining best gates, seasonality, packing list, and camera settings for the best tiger safari photos.',
    target_keyword: 'tadoba tiger safari',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'blog-2',
    website_id: DEFAULT_WEBSITE_ID,
    title: 'Pench National Park Booking Guide: Turia vs Karmajhiri',
    summary: 'A comparison guide clarifying the safari gates, booking costs, and top wildlife resort packages near Pench.',
    target_keyword: 'pench safari booking',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let inMemorySocialPosts: SocialPost[] = [
  {
    id: 'sp-1',
    website_id: DEFAULT_WEBSITE_ID,
    platform: 'instagram',
    headline: 'Roar of the Tadoba Wilderness!',
    visual_idea: 'Stunning close-up photo of a tiger crossing a jungle trail in the Moharli zone.',
    caption: 'Nothing compares to the thrill of locking eyes with a wild tiger in their natural habitat. 🐅 Permits for winter and summer safaris are opening soon.',
    cta: 'Reserve your permit packages now',
    status: 'scheduled',
    scheduled_date: '2026-06-25',
    scheduled_time: '09:00 AM',
    image_url: 'https://images.unsplash.com/photo-1602491453979-54a3a4a6cc39?auto=format&fit=crop&q=80&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'sp-2',
    website_id: DEFAULT_WEBSITE_ID,
    platform: 'facebook',
    headline: 'Your Next Weekend Getaway Awaits!',
    visual_idea: 'An luxury eco-resort swimming pool surrounded by deep teak forests at Pench.',
    caption: 'Need a break from the city? Just 2 hours from Nagpur, Pench National Park offers top-tier luxury wildlife resort packages paired with expert guides.',
    cta: 'Book your weekend safari packages',
    status: 'draft',
    scheduled_date: null,
    scheduled_time: null,
    image_url: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let inMemoryInquiries: Inquiry[] = [
  {
    id: 'inq-1',
    workspace_id: DEFAULT_WORKSPACE_ID,
    platform: 'instagram',
    customer_name: 'Aditya Sen',
    message: 'Hi, are safari slots available for this Saturday morning in Tadoba? We have a group of 4.',
    ai_reply: 'Hello Aditya! Yes, safari permits for Tadoba are available, but they are selling fast. For a group of 4, we can arrange a private open gypsy safari. To book, could you please confirm if you would like a core zone or buffer zone safari?',
    reply_confidence_score: 95,
    lead_intent_score: 92,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    updated_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'inq-2',
    workspace_id: DEFAULT_WORKSPACE_ID,
    platform: 'facebook',
    customer_name: 'Priyanka Patel',
    message: 'Hello, what are the resort rates near Pench for 2 nights?',
    ai_reply: 'Hi Priyanka! Our Pench resort packages range from ₹7,500/night for luxury tents to ₹12,000/night for private pool cottages, inclusive of meals. Would you like us to bundle these with tiger safari booking permits?',
    reply_confidence_score: 90,
    lead_intent_score: 85,
    created_at: new Date(Date.now() - 7200000).toISOString(),
    updated_at: new Date(Date.now() - 7200000).toISOString()
  }
];

let inMemoryLeads: Lead[] = [
  {
    id: 'lead-1',
    workspace_id: DEFAULT_WORKSPACE_ID,
    inquiry_id: 'inq-1',
    name: 'Aditya Sen',
    message: 'Hi, are safari slots available for this Saturday morning in Tadoba? We have a group of 4.',
    platform: 'instagram',
    status: 'hot_lead',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    updated_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'lead-2',
    workspace_id: DEFAULT_WORKSPACE_ID,
    inquiry_id: 'inq-2',
    name: 'Priyanka Patel',
    message: 'Hello, what are the resort rates near Pench for 2 nights?',
    platform: 'facebook',
    status: 'interested',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    updated_at: new Date(Date.now() - 7200000).toISOString()
  }
];

let inMemoryAnalyticsSnapshots: AnalyticsSnapshot[] = [
  {
    id: 'snap-1',
    workspace_id: DEFAULT_WORKSPACE_ID,
    seo_score: 65,
    aeo_score: 55,
    posts_generated: 12,
    scheduled_posts: 4,
    leads_generated: 15,
    ai_replies_sent: 25,
    snapshot_date: new Date(Date.now() - 14 * 24 * 3600000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 14 * 24 * 3600000).toISOString()
  },
  {
    id: 'snap-2',
    workspace_id: DEFAULT_WORKSPACE_ID,
    seo_score: 70,
    aeo_score: 60,
    posts_generated: 22,
    scheduled_posts: 7,
    leads_generated: 28,
    ai_replies_sent: 42,
    snapshot_date: new Date(Date.now() - 7 * 24 * 3600000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 7 * 24 * 3600000).toISOString()
  },
  {
    id: 'snap-3',
    workspace_id: DEFAULT_WORKSPACE_ID,
    seo_score: 73,
    aeo_score: 68,
    posts_generated: 32,
    scheduled_posts: 10,
    leads_generated: 45,
    ai_replies_sent: 68,
    snapshot_date: new Date().toISOString().split('T')[0],
    created_at: new Date().toISOString()
  }
];

// ==========================================
// EXPORTED QUERY FUNCTIONS
// ==========================================

export async function getWorkspaces(): Promise<Workspace[]> {
  if (supabase) {
    const { data, error } = await supabase.from('workspaces').select('*');
    if (!error && data) return data as Workspace[];
  }
  return inMemoryWorkspaces;
}

export async function getWebsites(workspaceId: string): Promise<Website[]> {
  if (supabase) {
    const { data, error } = await supabase.from('websites').select('*').eq('workspace_id', workspaceId);
    if (!error && data) return data as Website[];
  }
  return inMemoryWebsites.filter(w => w.workspace_id === workspaceId);
}

export async function saveWebsite(website: Omit<Website, 'id' | 'scraped_at' | 'updated_at'> & { id?: string }): Promise<Website> {
  const newWebsite: Website = {
    id: website.id || `web-${Math.random().toString(36).substr(2, 9)}`,
    workspace_id: website.workspace_id,
    url: website.url,
    business_summary: website.business_summary || '',
    services: website.services || [],
    target_audience: website.target_audience || '',
    location: website.location || '',
    scraped_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase.from('websites').upsert(newWebsite).select().single();
    if (!error && data) return data as Website;
  }

  // Update in memory
  const idx = inMemoryWebsites.findIndex(w => w.id === newWebsite.id || w.url === newWebsite.url);
  if (idx > -1) {
    inMemoryWebsites[idx] = newWebsite;
  } else {
    inMemoryWebsites.push(newWebsite);
  }
  return newWebsite;
}

export async function getSeoReport(websiteId: string): Promise<SeoReport | null> {
  if (supabase) {
    const { data, error } = await supabase.from('seo_reports').select('*').eq('website_id', websiteId).order('created_at', { ascending: false }).limit(1);
    if (!error && data && data.length > 0) return data[0] as SeoReport;
  }
  const report = inMemorySeoReports.find(r => r.website_id === websiteId);
  return report || null;
}

export async function saveSeoReport(report: Omit<SeoReport, 'id' | 'created_at' | 'updated_at'> & { id?: string }): Promise<SeoReport> {
  const newReport: SeoReport = {
    id: report.id || `seo-${Math.random().toString(36).substr(2, 9)}`,
    website_id: report.website_id,
    seo_score: report.seo_score,
    meta_title_suggestions: report.meta_title_suggestions,
    meta_description_suggestions: report.meta_description_suggestions,
    keywords: report.keywords,
    long_tail_keywords: report.long_tail_keywords,
    blog_opportunities: report.blog_opportunities,
    competitor_keywords: report.competitor_keywords,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase.from('seo_reports').upsert(newReport).select().single();
    if (!error && data) return data as SeoReport;
  }

  const idx = inMemorySeoReports.findIndex(r => r.website_id === newReport.website_id);
  if (idx > -1) {
    inMemorySeoReports[idx] = newReport;
  } else {
    inMemorySeoReports.push(newReport);
  }
  return newReport;
}

export async function getAeoReport(websiteId: string): Promise<AeoReport | null> {
  if (supabase) {
    const { data, error } = await supabase.from('aeo_reports').select('*').eq('website_id', websiteId).order('created_at', { ascending: false }).limit(1);
    if (!error && data && data.length > 0) return data[0] as AeoReport;
  }
  const report = inMemoryAeoReports.find(r => r.website_id === websiteId);
  return report || null;
}

export async function saveAeoReport(report: Omit<AeoReport, 'id' | 'created_at' | 'updated_at'> & { id?: string }): Promise<AeoReport> {
  const newReport: AeoReport = {
    id: report.id || `aeo-${Math.random().toString(36).substr(2, 9)}`,
    website_id: report.website_id,
    aeo_score: report.aeo_score,
    ai_search_visibility_score: report.ai_search_visibility_score,
    faq_database: report.faq_database,
    answer_snippets: report.answer_snippets,
    schema_recommendations: report.schema_recommendations,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase.from('aeo_reports').upsert(newReport).select().single();
    if (!error && data) return data as AeoReport;
  }

  const idx = inMemoryAeoReports.findIndex(r => r.website_id === newReport.website_id);
  if (idx > -1) {
    inMemoryAeoReports[idx] = newReport;
  } else {
    inMemoryAeoReports.push(newReport);
  }
  return newReport;
}

export async function getContentCalendar(websiteId: string): Promise<ContentCalendarItem[]> {
  if (supabase) {
    const { data, error } = await supabase.from('content_calendar').select('*').eq('website_id', websiteId).order('day_number', { ascending: true });
    if (!error && data) return data as ContentCalendarItem[];
  }
  return inMemoryContentCalendar.filter(c => c.website_id === websiteId);
}

export async function saveContentCalendar(items: Omit<ContentCalendarItem, 'id' | 'created_at' | 'updated_at'>[]): Promise<ContentCalendarItem[]> {
  const newItems: ContentCalendarItem[] = items.map((item, idx) => ({
    id: `cal-day-${item.day_number}-${idx}`,
    website_id: item.website_id,
    day_number: item.day_number,
    post_topic: item.post_topic,
    caption: item.caption,
    cta: item.cta,
    hashtags: item.hashtags,
    best_posting_time: item.best_posting_time,
    platform: item.platform,
    type: item.type,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }));

  if (supabase) {
    // Clear old items first
    await supabase.from('content_calendar').delete().eq('website_id', items[0].website_id);
    const { data, error } = await supabase.from('content_calendar').insert(newItems).select();
    if (!error && data) return data as ContentCalendarItem[];
  }

  // Update in memory
  inMemoryContentCalendar = inMemoryContentCalendar.filter(c => c.website_id !== items[0].website_id).concat(newItems);
  return newItems;
}

export async function getBlogIdeas(websiteId: string): Promise<BlogIdea[]> {
  if (supabase) {
    const { data, error } = await supabase.from('blog_ideas').select('*').eq('website_id', websiteId);
    if (!error && data) return data as BlogIdea[];
  }
  return inMemoryBlogIdeas.filter(b => b.website_id === websiteId);
}

export async function saveBlogIdea(idea: Omit<BlogIdea, 'id' | 'created_at' | 'updated_at'>): Promise<BlogIdea> {
  const newIdea: BlogIdea = {
    id: `blog-${Math.random().toString(36).substr(2, 9)}`,
    website_id: idea.website_id,
    title: idea.title,
    summary: idea.summary,
    target_keyword: idea.target_keyword,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase.from('blog_ideas').insert(newIdea).select().single();
    if (!error && data) return data as BlogIdea;
  }

  inMemoryBlogIdeas.push(newIdea);
  return newIdea;
}

export async function getSocialPosts(websiteId: string): Promise<SocialPost[]> {
  if (supabase) {
    const { data, error } = await supabase.from('social_posts').select('*').eq('website_id', websiteId).order('created_at', { ascending: false });
    if (!error && data) return data as SocialPost[];
  }
  return inMemorySocialPosts.filter(s => s.website_id === websiteId);
}

export async function saveSocialPost(post: Omit<SocialPost, 'id' | 'created_at' | 'updated_at'> & { id?: string }): Promise<SocialPost> {
  const newPost: SocialPost = {
    id: post.id || `sp-${Math.random().toString(36).substr(2, 9)}`,
    website_id: post.website_id,
    platform: post.platform,
    headline: post.headline,
    visual_idea: post.visual_idea,
    caption: post.caption,
    cta: post.cta,
    status: post.status,
    scheduled_date: post.scheduled_date,
    scheduled_time: post.scheduled_time,
    image_url: post.image_url,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase.from('social_posts').upsert(newPost).select().single();
    if (!error && data) return data as SocialPost;
  }

  const idx = inMemorySocialPosts.findIndex(s => s.id === newPost.id);
  if (idx > -1) {
    inMemorySocialPosts[idx] = newPost;
  } else {
    inMemorySocialPosts.push(newPost);
  }
  return newPost;
}

export async function getInquiries(workspaceId: string): Promise<Inquiry[]> {
  if (supabase) {
    const { data, error } = await supabase.from('inquiries').select('*').eq('workspace_id', workspaceId).order('created_at', { ascending: false });
    if (!error && data) return data as Inquiry[];
  }
  return inMemoryInquiries.filter(i => i.workspace_id === workspaceId);
}

export async function saveInquiry(inquiry: Omit<Inquiry, 'id' | 'created_at' | 'updated_at'>): Promise<Inquiry> {
  const newInq: Inquiry = {
    id: `inq-${Math.random().toString(36).substr(2, 9)}`,
    workspace_id: inquiry.workspace_id,
    platform: inquiry.platform,
    customer_name: inquiry.customer_name,
    message: inquiry.message,
    ai_reply: inquiry.ai_reply,
    reply_confidence_score: inquiry.reply_confidence_score,
    lead_intent_score: inquiry.lead_intent_score,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase.from('inquiries').insert(newInq).select().single();
    if (!error && data) return data as Inquiry;
  }

  inMemoryInquiries.push(newInq);

  // Auto-generate CRM lead if lead intent score matches criteria (> 70)
  if (newInq.lead_intent_score > 70) {
    await saveLead({
      workspace_id: newInq.workspace_id,
      inquiry_id: newInq.id,
      name: newInq.customer_name,
      message: newInq.message,
      platform: newInq.platform,
      status: newInq.lead_intent_score > 85 ? 'hot_lead' : 'interested',
      timestamp: newInq.created_at
    });
  }

  return newInq;
}

export async function getLeads(workspaceId: string): Promise<Lead[]> {
  if (supabase) {
    const { data, error } = await supabase.from('leads').select('*').eq('workspace_id', workspaceId).order('timestamp', { ascending: false });
    if (!error && data) return data as Lead[];
  }
  return inMemoryLeads.filter(l => l.workspace_id === workspaceId);
}

export async function saveLead(lead: Omit<Lead, 'id' | 'updated_at'> & { id?: string }): Promise<Lead> {
  const newLead: Lead = {
    id: lead.id || `lead-${Math.random().toString(36).substr(2, 9)}`,
    workspace_id: lead.workspace_id,
    inquiry_id: lead.inquiry_id,
    name: lead.name,
    message: lead.message,
    platform: lead.platform,
    status: lead.status,
    timestamp: lead.timestamp || new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase.from('leads').upsert(newLead).select().single();
    if (!error && data) return data as Lead;
  }

  const idx = inMemoryLeads.findIndex(l => l.id === newLead.id);
  if (idx > -1) {
    inMemoryLeads[idx] = newLead;
  } else {
    inMemoryLeads.push(newLead);
  }
  return newLead;
}

export async function getAnalyticsSnapshots(workspaceId: string): Promise<AnalyticsSnapshot[]> {
  if (supabase) {
    const { data, error } = await supabase.from('analytics_snapshots').select('*').eq('workspace_id', workspaceId).order('snapshot_date', { ascending: true });
    if (!error && data) return data as AnalyticsSnapshot[];
  }
  return inMemoryAnalyticsSnapshots.filter(s => s.workspace_id === workspaceId);
}

export async function saveAnalyticsSnapshot(snapshot: Omit<AnalyticsSnapshot, 'id' | 'created_at'>): Promise<AnalyticsSnapshot> {
  const newSnap: AnalyticsSnapshot = {
    id: `snap-${Math.random().toString(36).substr(2, 9)}`,
    workspace_id: snapshot.workspace_id,
    seo_score: snapshot.seo_score,
    aeo_score: snapshot.aeo_score,
    posts_generated: snapshot.posts_generated,
    scheduled_posts: snapshot.scheduled_posts,
    leads_generated: snapshot.leads_generated,
    ai_replies_sent: snapshot.ai_replies_sent,
    snapshot_date: snapshot.snapshot_date,
    created_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase.from('analytics_snapshots').insert(newSnap).select().single();
    if (!error && data) return data as AnalyticsSnapshot;
  }

  inMemoryAnalyticsSnapshots.push(newSnap);
  return newSnap;
}
export { DEFAULT_WORKSPACE_ID, DEFAULT_WEBSITE_ID };
