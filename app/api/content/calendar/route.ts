// app/api/content/calendar/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/ai/gemini';
import { contentSystemInstruction, formatContentPrompt } from '@/lib/ai/prompts/content';
import { 
  getWebsites, saveContentCalendar, saveBlogIdea, saveSocialPost, DEFAULT_WEBSITE_ID 
} from '@/lib/supabase/queries';

export async function POST(request: NextRequest) {
  try {
    const { websiteId = DEFAULT_WEBSITE_ID } = await request.json();

    const websites = await getWebsites('default');
    const website = websites.find(w => w.id === websiteId) || websites[0];

    if (!website) {
      return NextResponse.json({ error: 'No website profile found. Run analysis first.' }, { status: 404 });
    }

    console.log(`Generating Content Calendar for website: ${website.url}`);

    const prompt = formatContentPrompt(
      website.business_summary || '',
      JSON.stringify(website.services || []),
      website.target_audience || ''
    );

    interface GeminiContent {
      calendar: {
        dayNumber: number;
        postTopic: string;
        caption: string;
        cta: string;
        hashtags: string[];
        bestPostingTime: string;
        platform: 'instagram' | 'facebook';
        type: 'post' | 'reel' | 'story';
      }[];
      blogIdeas: {
        title: string;
        summary: string;
        targetKeyword: string;
      }[];
      socialPosts: {
        platform: string;
        headline: string;
        visualIdea: string;
        caption: string;
        cta: string;
        predictedReach?: number;
        predictedEngagement?: number;
        audioSuggestion?: string;
      }[];
      followerGrowthStrategy: string;
      dmLeadCaptureStrategy: string;
      commentEngagementStrategy: string;
    }

    const contentData = await generateJSON<GeminiContent>(
      prompt,
      contentSystemInstruction
    );

    // Save Calendar Items
    console.log('Saving generated calendar to DB...');
    const savedCalendar = await saveContentCalendar(
      contentData.calendar.map(item => ({
        website_id: website.id,
        day_number: item.dayNumber,
        post_topic: item.postTopic,
        caption: item.caption,
        cta: item.cta,
        hashtags: item.hashtags,
        best_posting_time: item.bestPostingTime,
        platform: item.platform,
        type: item.type
      }))
    );

    // Save Blog Ideas
    console.log('Saving blog ideas...');
    const savedBlogs = [];
    if (contentData.blogIdeas) {
      for (const blog of contentData.blogIdeas) {
        const savedBlog = await saveBlogIdea({
          website_id: website.id,
          title: blog.title,
          summary: blog.summary,
          target_keyword: blog.targetKeyword
        });
        savedBlogs.push(savedBlog);
      }
    }

    // Save Social Posts Drafts
    console.log('Saving social post drafts...');
    const savedPosts = [];
    if (contentData.socialPosts) {
      for (const post of contentData.socialPosts) {
        const savedPost = await saveSocialPost({
          website_id: website.id,
          platform: post.platform,
          headline: post.headline,
          visual_idea: post.visualIdea,
          caption: post.caption,
          cta: post.cta,
          status: 'draft',
          scheduled_date: null,
          scheduled_time: null,
          image_url: post.platform === 'instagram' 
            ? 'https://images.unsplash.com/photo-1602491453979-54a3a4a6cc39?auto=format&fit=crop&q=80&w=800' // fallback stock tiger
            : 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800',
        });
        savedPosts.push({
          ...savedPost,
          predictedReach: post.predictedReach || 1200,
          predictedEngagement: post.predictedEngagement || 80,
          audioSuggestion: post.audioSuggestion || 'Trending Instrumental Beats'
        });
      }
    }

    return NextResponse.json({
      success: true,
      calendar: savedCalendar,
      blogIdeas: savedBlogs,
      socialPosts: savedPosts,
      followerGrowthStrategy: contentData.followerGrowthStrategy,
      dmLeadCaptureStrategy: contentData.dmLeadCaptureStrategy,
      commentEngagementStrategy: contentData.commentEngagementStrategy
    });
  } catch (error: any) {
    console.error('Error generating calendar:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate content calendar' }, { status: 500 });
  }
}
