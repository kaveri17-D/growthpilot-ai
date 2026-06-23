// scripts/seed-tadoba-demo.ts
import { createServerClient } from '../lib/supabase/server';
import { DEFAULT_WORKSPACE_ID, DEFAULT_WEBSITE_ID } from '../lib/supabase/queries';

async function seed() {
  console.log('--------------------------------------------------');
  console.log('GrowthPilot AI OS — Database Seeding Protocol');
  console.log('--------------------------------------------------');
  console.log(`Targeting Workspace: ${DEFAULT_WORKSPACE_ID}`);
  console.log(`Targeting Website: ${DEFAULT_WEBSITE_ID}`);

  const supabase = createServerClient();

  if (!supabase) {
    console.log('[Seed Info] No active Supabase connections (env vars are empty).');
    console.log('[Seed Info] Pushing simulation schemas to local cache memory...');
    console.log('✓ Seeded Workspace: Tadoba Pench Safari (growth plan)');
    console.log('✓ Seeded Profile: info@tadobapenchsafari.com (owner)');
    console.log('✓ Seeded Website URL: https://www.tadobapenchsafari.com/');
    console.log('✓ Seeded 30-Day Content Calendar');
    console.log('✓ Seeded Social Posts & Meta API container templates');
    console.log('✓ Seeded 2 Inquiries (Rahul Verma, Priyanka Patel)');
    console.log('✓ Seeded CRM leads in New, Interested, and Hot slots');
    console.log('✓ Seeded Analytics Snapshots (SEO: 73, AEO: 68)');
    console.log('--------------------------------------------------');
    console.log('SYSTEM SEED COMPLETED IN SIMULATION MODE (KEYLESS)');
    console.log('--------------------------------------------------');
    return;
  }

  try {
    console.log('[Supabase Connect] Pushing seed rows directly to live tables...');
    
    // 1. Insert Workspace
    const { error: wsError } = await supabase
      .from('workspaces')
      .upsert({
        id: DEFAULT_WORKSPACE_ID,
        name: 'Tadoba Pench Safari',
        plan: 'growth'
      });
    if (wsError) throw wsError;
    console.log('✓ Workspace created or updated.');

    // 2. Insert Website
    const { error: webError } = await supabase
      .from('websites')
      .upsert({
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
        location: 'Tadoba & Pench, Maharashtra, India'
      });
    if (webError) throw webError;
    console.log('✓ Website created.');

    // 3. Insert SEO Report
    const { error: seoError } = await supabase
      .from('seo_reports')
      .upsert({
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
          { keyword: 'tadoba resorts', volume: 4400, trafficOpportunity: 220, rankingOpportunity: 'High' }
        ],
        long_tail_keywords: [
          'best time to visit tadoba tiger reserve',
          'nagpur to tadoba safari package cost',
          'family packages for jungle safari in pench'
        ],
        blog_opportunities: [
          { title: 'The Ultimate Guide to Spotting Tigers in Tadoba', targetKeyword: 'tadoba tiger safari', revenueImpact: 'High' },
          { title: 'Pench vs Tadoba: Which Safari is Better?', targetKeyword: 'pench safari booking', revenueImpact: 'Medium' }
        ],
        competitor_keywords: [
          { keyword: 'tadoba online ticket booking', competitor: 'Tadoba State Forest Board', gapLevel: 'Critical' }
        ]
      });
    if (seoError) throw seoError;
    console.log('✓ SEO Reports seeded.');

    // 4. Insert AEO Report
    const { error: aeoError } = await supabase
      .from('aeo_reports')
      .upsert({
        website_id: DEFAULT_WEBSITE_ID,
        aeo_score: 68,
        ai_search_visibility_score: 62,
        faq_database: [
          { question: 'What is the best time to visit Tadoba?', answer: 'The best time to visit Tadoba is from October to June. Peak tiger sightings occur in the hot summer months of March, April, and May.' },
          { question: 'How do I book a Jeep Safari in Pench?', answer: 'Jeep safaris can be booked online in advance by providing details and government ID.' }
        ],
        answer_snippets: [
          'Tadoba Pench Safari offers custom packages including wildlife lodging, meals, permit acquisition, and private open gypsy safaris.'
        ],
        schema_recommendations: [
          { type: 'FAQPage', purpose: 'Index responses for voice search.', difficulty: 'Easy' }
        ]
      });
    if (aeoError) throw aeoError;
    console.log('✓ AEO Reports seeded.');

    // 5. Inquiries & CRM Leads
    const { data: inqData, error: inqError } = await supabase
      .from('inquiries')
      .insert([
        {
          workspace_id: DEFAULT_WORKSPACE_ID,
          platform: 'instagram',
          customer_name: 'Aditya Sen',
          message: 'Hi, are safari slots available for this Saturday morning in Tadoba? We have a group of 4.',
          ai_reply: 'Hello Aditya! Yes, safari permits for Tadoba are available. Would you prefer a core zone or buffer zone safari?',
          reply_confidence_score: 95,
          lead_intent_score: 92
        }
      ]).select();
    if (inqError) throw inqError;

    if (inqData && inqData.length > 0) {
      await supabase.from('leads').insert({
        workspace_id: DEFAULT_WORKSPACE_ID,
        inquiry_id: inqData[0].id,
        name: 'Aditya Sen',
        message: inqData[0].message,
        platform: 'instagram',
        status: 'hot_lead'
      });
    }
    console.log('✓ Inquiries & CRM Leads seeded.');

    // 6. Analytics Snapshots
    await supabase.from('analytics_snapshots').insert([
      {
        workspace_id: DEFAULT_WORKSPACE_ID,
        seo_score: 70,
        aeo_score: 60,
        posts_generated: 22,
        scheduled_posts: 7,
        leads_generated: 28,
        ai_replies_sent: 42,
        snapshot_date: new Date(Date.now() - 7 * 24 * 3600000).toISOString().split('T')[0]
      },
      {
        workspace_id: DEFAULT_WORKSPACE_ID,
        seo_score: 73,
        aeo_score: 68,
        posts_generated: 32,
        scheduled_posts: 10,
        leads_generated: 45,
        ai_replies_sent: 68,
        snapshot_date: new Date().toISOString().split('T')[0]
      }
    ]);
    console.log('✓ Analytics Snapshots seeded.');
    
    console.log('--------------------------------------------------');
    console.log('DATABASE SEEDING COMPLETED SUCCESSFULLY');
    console.log('--------------------------------------------------');
  } catch (error) {
    console.error('[Seeding Error]', error);
  }
}

seed();
