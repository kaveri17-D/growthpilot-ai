// app/api/aeo/generate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/ai/gemini';
import { aeoSystemInstruction, formatAEOPrompt } from '@/lib/ai/prompts/aeo';
import { getWebsites, saveAeoReport, DEFAULT_WEBSITE_ID } from '@/lib/supabase/queries';
import { AeoReport } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { websiteId = DEFAULT_WEBSITE_ID } = await request.json();

    const websites = await getWebsites('default');
    const website = websites.find(w => w.id === websiteId) || websites[0];

    if (!website) {
      return NextResponse.json({ error: 'No website found for this workspace. Run Website analysis first.' }, { status: 404 });
    }

    console.log(`Generating AEO Report for website: ${website.url}`);

    const prompt = formatAEOPrompt(
      website.business_summary || '',
      JSON.stringify(website.services || []),
      website.location || ''
    );

    const aeoData = await generateJSON<any>(
      prompt,
      aeoSystemInstruction
    );

    // Save report to database aeo_reports table
    const savedReport = await saveAeoReport({
      website_id: website.id,
      aeo_score: aeoData.aeo_score || aeoData.aeoScore || 65,
      ai_search_visibility_score: aeoData.ai_search_visibility_score || aeoData.aiSearchVisibilityScore || 60,
      faq_database: aeoData.faq_database || [],
      answer_snippets: aeoData.answer_snippets || [],
      schema_recommendations: aeoData.schema_recommendations || []
    });

    return NextResponse.json({
      success: true,
      report: savedReport
    });
  } catch (error: any) {
    console.error('Error generating AEO report:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate AEO report' }, { status: 500 });
  }
}
