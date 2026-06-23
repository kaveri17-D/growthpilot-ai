// app/api/crm/leads/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getLeads, saveLead, DEFAULT_WORKSPACE_ID } from '@/lib/supabase/queries';

export async function GET(request: NextRequest) {
  try {
    const leads = await getLeads(DEFAULT_WORKSPACE_ID);
    return NextResponse.json({ success: true, leads });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch leads' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { lead } = body;

    if (!lead || !lead.id) {
      return NextResponse.json({ error: 'Lead structure is invalid' }, { status: 400 });
    }

    const savedLead = await saveLead(lead);
    return NextResponse.json({ success: true, lead: savedLead });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update lead' }, { status: 500 });
  }
}
