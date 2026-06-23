// app/api/inquiries/reply/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/ai/gemini';
import { inquiryReplySystemInstruction, formatInquiryReplyPrompt } from '@/lib/ai/prompts/inquiry-reply';
import { saveInquiry, getInquiries, getWebsites, DEFAULT_WORKSPACE_ID } from '@/lib/supabase/queries';

export async function GET(request: NextRequest) {
  try {
    const inquiries = await getInquiries(DEFAULT_WORKSPACE_ID);
    return NextResponse.json({ success: true, inquiries });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch inquiries' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, message, platform, workspaceId = DEFAULT_WORKSPACE_ID } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Fetch workspace context/website
    const websites = await getWebsites(workspaceId);
    const website = websites[0];

    const businessSummary = website?.business_summary || 'Tadoba Pench Safari offers wildlife tourism, jeep safari permit booking, and luxury resort booking packages.';
    const servicesStr = JSON.stringify(website?.services || []);

    console.log(`Processing inquiry on ${platform} from ${name}: "${message}"`);

    // Call Gemini
    const prompt = formatInquiryReplyPrompt(name, message, platform, businessSummary, servicesStr);

    interface GeminiReply {
      aiReply: string;
      replyConfidenceScore: number;
      leadIntentScore: number;
      bookingProbability?: number;
      urgencyScore?: number;
    }

    const aiOutput = await generateJSON<GeminiReply>(
      prompt,
      inquiryReplySystemInstruction
    );

    // Save to inquiries (and triggers lead creation if intent score > 70)
    const savedInquiry = await saveInquiry({
      workspace_id: workspaceId,
      platform: platform as 'instagram' | 'facebook',
      customer_name: name || 'Anonymous User',
      message,
      ai_reply: aiOutput.aiReply,
      reply_confidence_score: aiOutput.replyConfidenceScore || 85,
      lead_intent_score: aiOutput.leadIntentScore || 70
    });

    return NextResponse.json({
      success: true,
      inquiry: savedInquiry,
      bookingProbability: aiOutput.bookingProbability || 75,
      urgencyScore: aiOutput.urgencyScore || 60
    });
  } catch (error: any) {
    console.error('Error replying to inquiry:', error);
    return NextResponse.json({ error: error.message || 'Failed to process inquiry' }, { status: 500 });
  }
}
