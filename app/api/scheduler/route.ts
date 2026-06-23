// app/api/scheduler/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getSocialPosts, saveSocialPost, DEFAULT_WEBSITE_ID } from '@/lib/supabase/queries';
import { publishToMeta } from '@/lib/social/meta-client';

export async function GET(request: NextRequest) {
  try {
    const websiteId = request.nextUrl.searchParams.get('websiteId') || DEFAULT_WEBSITE_ID;
    const posts = await getSocialPosts(websiteId);
    return NextResponse.json({ success: true, posts });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { post } = body;

    if (!post || !post.website_id) {
      return NextResponse.json({ error: 'Post structure is invalid' }, { status: 400 });
    }

    // Save/update post
    const savedPost = await saveSocialPost(post);

    // If status is changed to published, trigger simulator
    let metaOutput = null;
    if (savedPost.status === 'published') {
      metaOutput = await publishToMeta({
        platform: savedPost.platform as 'instagram' | 'facebook',
        accessToken: 'EAACEdEose0cBA...',
        pageOrAccountId: '1234567890',
        caption: savedPost.caption || '',
        imageUrl: savedPost.image_url || undefined
      });
    }

    return NextResponse.json({
      success: true,
      post: savedPost,
      metaSimulation: metaOutput
    });
  } catch (error: any) {
    console.error('Error saving scheduled post:', error);
    return NextResponse.json({ error: error.message || 'Failed to save scheduled post' }, { status: 500 });
  }
}
