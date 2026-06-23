// app/api/inquiries/webhook/instagram/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/ai/gemini';
import { inquiryReplySystemInstruction, formatInquiryReplyPrompt } from '@/lib/ai/prompts/inquiry-reply';
import { saveInquiry, getWebsites, DEFAULT_WORKSPACE_ID } from '@/lib/supabase/queries';

// GET verification for Meta webhook setup
export async function GET(request: NextRequest) {
  const hubMode = request.nextUrl.searchParams.get('hub.mode');
  const hubChallenge = request.nextUrl.searchParams.get('hub.challenge');
  const hubVerifyToken = request.nextUrl.searchParams.get('hub.verify_token');

  // Verify token match
  if (hubMode === 'subscribe' && hubVerifyToken === 'growthpilot_verify_token') {
    return new Response(hubChallenge, { status: 200 });
  }
  return NextResponse.json({ error: 'Unauthorized verification request' }, { status: 403 });
}

// POST receiver for messages
export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    console.log('[Instagram Webhook] Received event payload:', JSON.stringify(payload));

    // Meta Webhook JSON Envelope Extraction:
    // entry[0].messaging[0].message.text
    const entry = payload.entry?.[0];
    const messaging = entry?.messaging?.[0];
    const messageText = messaging?.message?.text;
    const senderId = messaging?.sender?.id || 'insta-user-999';

    if (!messageText) {
      return NextResponse.json({ success: true, message: 'No message content to process' });
    }

    const websites = await getWebsites(DEFAULT_WORKSPACE_ID);
    const website = websites[0];
    const summary = website?.business_summary || 'Wildlife lodging and tiger safaris.';
    const services = JSON.stringify(website?.services || []);

    const prompt = formatInquiryReplyPrompt(
      `Instagram User ${senderId}`,
      messageText,
      'instagram',
      summary,
      services
    );

    interface GeminiReply {
      aiReply: string;
      replyConfidenceScore: number;
      leadIntentScore: number;
    }
    const aiOutput = await generateJSON<GeminiReply>(prompt, inquiryReplySystemInstruction);

    // Save to DB
    const savedInq = await saveInquiry({
      workspace_id: DEFAULT_WORKSPACE_ID,
      platform: 'instagram',
      customer_name: `Insta User ${senderId.substring(0, 5)}`,
      message: messageText,
      ai_reply: aiOutput.aiReply,
      reply_confidence_score: aiOutput.replyConfidenceScore || 90,
      lead_intent_score: aiOutput.leadIntentScore || 70
    });

    return NextResponse.json({
      success: true,
      inquiry: savedInq
    });
  } catch (error: any) {
    console.error('[Instagram Webhook Error]', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
