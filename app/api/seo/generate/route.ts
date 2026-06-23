// app/api/seo/generate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/ai/gemini';
import { seoSystemInstruction, formatSEOPrompt } from '@/lib/ai/prompts/seo';
import { getWebsites, saveSeoReport, DEFAULT_WEBSITE_ID } from '@/lib/supabase/queries';
import { SeoReport } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { websiteId = DEFAULT_WEBSITE_ID } = await request.json();

    // Fetch website record
    // In our repository, we default to the in-memory web item if no DB is connected
    const websites = await getWebsites('default'); 
    const website = websites.find(w => w.id === websiteId) || websites[0];

    if (!website) {
      return NextResponse.json({ error: 'No website found for this workspace. Run Website analysis first.' }, { status: 404 });
    }

    console.log(`Generating SEO Report for website: ${website.url}`);

    const prompt = formatSEOPrompt(
      website.business_summary || '',
      JSON.stringify(website.services || []),
      website.location || ''
    );

    const seoData = await generateJSON<any>(
      prompt,
      seoSystemInstruction
    );

    // Persist to seo_reports table
    const savedReport = await saveSeoReport({
      website_id: website.id,
      seo_score: seoData.seo_score || seoData.seoScore || 70,
      meta_title_suggestions: seoData.meta_title_suggestions || [],
      meta_description_suggestions: seoData.meta_description_suggestions || [],
      keywords: seoData.keywords || [],
      long_tail_keywords: seoData.long_tail_keywords || [],
      blog_opportunities: seoData.blog_opportunities || [],
      competitor_keywords: seoData.competitor_keywords || []
    });

    return NextResponse.json({
      success: true,
      report: savedReport
    });
  } catch (error: any) {
    console.error('Error generating SEO report:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate SEO report' }, { status: 500 });
  }
}
