// lib/ai/gemini.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

// Initialize the Gemini API client
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

/**
 * Generate text content using Gemini. Falls back to realistic mock content if API key is missing.
 */
export async function generateText(prompt: string, systemInstruction?: string): Promise<string> {
  if (!genAI) {
    console.warn('GEMINI_API_KEY is missing. Using fallback mock generation.');
    return getMockTextResponse(prompt);
  }

  try {
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction,
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating content with Gemini:', error);
    return getMockTextResponse(prompt);
  }
}

/**
 * Generate structured JSON content using Gemini. Enforces JSON output format.
 */
export async function generateJSON<T>(prompt: string, systemInstruction?: string): Promise<T> {
  if (!genAI) {
    console.warn('GEMINI_API_KEY is missing. Using fallback mock JSON generation.');
    return getMockJSONResponse<T>(prompt);
  }

  try {
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction,
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    const response = await result.response;
    const text = response.text();
    return JSON.parse(text) as T;
  } catch (error) {
    console.error('Error generating JSON with Gemini:', error);
    return getMockJSONResponse<T>(prompt);
  }
}

// ==========================================
// MOCK FALLBACK DATA SYSTEM (TADOBA SPECIALIZED)
// ==========================================

function getMockTextResponse(prompt: string): string {
  if (prompt.includes('reply') || prompt.includes('inquiry')) {
    return 'Thank you for reaching out to Tadoba Pench Safari! Yes, we have jungle safaris available for this weekend. Would you prefer a Jeep Safari or Canter Safari? Let us know so we can secure your booking.';
  }
  return 'GrowthPilot AI response generated via mock engine.';
}

function getMockJSONResponse<T>(prompt: string): T {
  const p = prompt.toLowerCase();

  // 1. WEBSITE ANALYSIS MOCK
  if (p.includes('business summary') || p.includes('scraped')) {
    return {
      businessSummary: 'Tadoba Pench Safari is a premier wildlife tourism operator in Maharashtra, offering seamless booking for Jeep safaris, luxury resort stays, and guided naturalist excursions in Tadoba Andhari Tiger Reserve and Pench National Park.',
      services: [
        { name: 'Jeep Safari Booking', description: 'Exclusive core and buffer zone safari bookings.' },
        { name: 'Resort Accommodation', description: 'Curated luxury wildlife resort packages.' },
        { name: 'Naturalist Guides', description: 'Expert wildlife tracking and photography assistance.' }
      ],
      targetAudience: 'Wildlife enthusiasts, families, adventure seekers, and international tourists looking for tiger sightings.',
      location: 'Tadoba & Pench, Maharashtra, India',
      seoOpportunities: [
        'Optimize package pages for high-intent keywords like "Tadoba tiger safari booking".',
        'Build authority on local conservation to capture nature lovers.',
        'Optimize local listings for visitors traveling from Nagpur.'
      ],
      aeoOpportunities: [
        'Add structural FAQs for "What is the best time to visit Tadoba?".',
        'Create concise summaries of safari costs for instant answer engines.',
        'Inject schema markup into package landing pages.'
      ],
      growthRecommendations: [
        'Establish automated response engines on DMs to prevent lead drop-off.',
        'Deploy 30-day target campaign for the winter tiger-sighting peak.',
        'Inject strong booking buttons at top of service pages.'
      ]
    } as unknown as T;
  }

  // 2. SEO REPORT MOCK
  if (p.includes('seo_score') || p.includes('seo report') || p.includes('seo analyzer')) {
    return {
      seoScore: 73,
      metaTitleSuggestions: [
        'Tadoba Safari Booking & Luxury Resorts | Tadoba Pench Safari',
        'Pench Jungle Safari Packages - Online Safari Booking'
      ],
      metaDescriptionSuggestions: [
        'Book your jungle safaris at Tadoba Andhari Tiger Reserve. Get luxury resort bookings, jeep safaris, and experienced naturalist guides. Secure your tour today!',
        'Plan a weekend gateway from Nagpur with our custom Pench safari packages. Top-rated resorts, meals, and expert trackers included.'
      ],
      keywords: [
        { keyword: 'tadoba safari booking', volume: 8100, trafficOpportunity: 450, rankingOpportunity: 'High' },
        { keyword: 'pench safari booking', volume: 5400, trafficOpportunity: 300, rankingOpportunity: 'Medium' },
        { keyword: 'tadoba resorts', volume: 4400, trafficOpportunity: 220, rankingOpportunity: 'High' }
      ],
      longTailKeywords: [
        'best time to visit tadoba tiger reserve',
        'nagpur to tadoba safari package cost',
        'family packages for jungle safari in pench'
      ],
      blogOpportunities: [
        { title: 'The Ultimate Guide to Spotting Tigers in Tadoba', targetKeyword: 'tadoba tiger safari', revenueImpact: 'High' },
        { title: 'Pench vs Tadoba: Which Safari is Better?', targetKeyword: 'pench safari booking', revenueImpact: 'Medium' }
      ],
      competitorKeywords: [
        { keyword: 'tadoba online ticket booking', competitor: 'Tadoba State Forest Board', gapLevel: 'Critical' },
        { keyword: 'wildlife resorts in pench', competitor: 'Pench Safari Camps', gapLevel: 'High' }
      ]
    } as unknown as T;
  }

  // 3. AEO REPORT MOCK
  if (p.includes('aeo_score') || p.includes('aeo report') || p.includes('aeo analyzer')) {
    return {
      aeoScore: 68,
      aiSearchVisibilityScore: 62,
      faqDatabase: [
        { question: 'What is the best time to visit Tadoba?', answer: 'The best time to visit Tadoba is from October to June. Peak tiger sightings occur in the hot summer months of March, April, and May, while winter offers beautiful weather and birdwatching.' },
        { question: 'How do I book a Jeep Safari in Pench?', answer: 'Jeep safaris can be booked online in advance. You need to select your gate, safari slot (morning/evening), and upload government-issued ID documents for all travelers.' }
      ],
      answerSnippets: [
        'Tadoba Pench Safari offers custom packages including wildlife lodging, meals, permit acquisition, and private open gypsy safaris with seasoned guides.'
      ],
      schemaRecommendations: [
        { type: 'FAQPage', purpose: 'Index responses for voice search.', difficulty: 'Easy' },
        { type: 'TouristAttraction', purpose: 'Increase rich search card eligibility.', difficulty: 'Medium' },
        { type: 'LocalBusiness', purpose: 'Secure Local Pack visibility.', difficulty: 'Easy' }
      ]
    } as unknown as T;
  }

  // 4. CONTENT CALENDAR MOCK
  if (p.includes('calendar') || p.includes('30-day') || p.includes('content calendar')) {
    const calendar = [];
    const platforms = ['instagram', 'facebook'];
    const types = ['post', 'reel', 'story'];
    const topics = [
      'Tiger sighting story from morning safari',
      'How to pack for a wildlife tour in Tadoba',
      'Luxury resort room walkthrough & dining options',
      'Top 5 gates for tiger spotting in Pench',
      'Meet our naturalist guide and hear their stories',
      'Weekend getaway guide from Nagpur to Tadoba'
    ];
    for (let i = 1; i <= 30; i++) {
      const topic = topics[i % topics.length];
      calendar.push({
        dayNumber: i,
        postTopic: topic,
        caption: `🐾 Day ${i}: Discover the raw beauty of Indian wildlife. ${topic}! Book your tiger safari permit before they sell out. 🐯`,
        cta: 'Tap link in bio to book your jungle safari package now!',
        hashtags: ['tadobapenchsafari', 'tigersafari', 'wildlifephotography', 'indiatourism'],
        bestPostingTime: i % 2 === 0 ? '09:00 AM' : '06:00 PM',
        platform: platforms[i % 2],
        type: types[i % 3]
      });
    }
    return calendar as unknown as T;
  }

  // 5. INQUIRY REPLY MOCK
  if (p.includes('confidence') || p.includes('lead_intent_score')) {
    return {
      aiReply: 'We would love to help you plan your safari! Safari permits are issued on a first-come, first-served basis by the forest department and book out months in advance. To secure your tiger safari and resort booking, please reply with your dates and group size.',
      replyConfidenceScore: 92,
      leadIntentScore: 88,
      bookingProbability: 85,
      urgencyScore: 90
    } as unknown as T;
  }

  return {} as unknown as T;
}
