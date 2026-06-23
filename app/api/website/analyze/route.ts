// app/api/website/analyze/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { scrapeWebsite } from '@/lib/scraper/website-scraper';
import { generateJSON } from '@/lib/ai/gemini';
import { websiteAnalysisSystemInstruction, formatWebsiteAnalysisPrompt } from '@/lib/ai/prompts/website-analysis';
import { saveWebsite, DEFAULT_WORKSPACE_ID } from '@/lib/supabase/queries';

export async function POST(request: NextRequest) {
  try {
    const { url, workspaceId = DEFAULT_WORKSPACE_ID } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Step 1: Scrape text and headings
    console.log(`Scraping content from: ${url}`);
    const scrapeResult = await scrapeWebsite(url);

    // Step 2: Ask Gemini for business profile extraction
    console.log('Sending parsed text to Gemini...');
    const prompt = formatWebsiteAnalysisPrompt(
      scrapeResult.url,
      scrapeResult.title,
      scrapeResult.metaDescription,
      scrapeResult.visibleText
    );

    interface GeminiAnalysis {
      businessSummary: string;
      services: { name: string; description: string }[];
      targetAudience: string;
      location: string;
      seoOpportunities: string[];
      aeoOpportunities: string[];
      growthRecommendations: string[];
    }

    const aiOutput = await generateJSON<GeminiAnalysis>(
      prompt,
      websiteAnalysisSystemInstruction
    );

    // Step 3: Save to database websites table
    console.log('Saving site profile to database...');
    const savedWebsite = await saveWebsite({
      workspace_id: workspaceId,
      url: scrapeResult.url,
      business_summary: aiOutput.businessSummary,
      services: aiOutput.services,
      target_audience: aiOutput.targetAudience,
      location: aiOutput.location
    });

    return NextResponse.json({
      success: true,
      website: savedWebsite,
      seoOpportunities: aiOutput.seoOpportunities,
      aeoOpportunities: aiOutput.aeoOpportunities,
      growthRecommendations: aiOutput.growthRecommendations
    });
  } catch (error: any) {
    console.error('Error in website analyzer endpoint:', error);
    return NextResponse.json({ error: error.message || 'Failed to analyze website' }, { status: 500 });
  }
}
