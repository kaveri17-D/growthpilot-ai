// app/(auth)/actions.ts
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createServerClient } from '@/lib/supabase/server';

/**
 * Handle user login
 */
export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email and password are required' };
  }

  const supabaseServer = createServerClient();

  if (supabaseServer) {
    // Attempt real sign-in
    const { data, error } = await supabaseServer.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { error: error.message };
    }

    if (data.session) {
      // Set session cookie
      const cookieStore = await cookies();
      cookieStore.set('growthpilot-session', data.session.access_token, {
        path: '/',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 1 week
      });
    }
  } else {
    // Mock authentication bypass for local testing
    console.log('No Supabase client available, simulating login');
    if (email === 'demo@growthpilot.ai' || email.includes('@')) {
      const cookieStore = await cookies();
      cookieStore.set('growthpilot-session', 'mock-session-token-12345', {
        path: '/',
        httpOnly: false, // Make it accessible client-side if needed for mock updates
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
      });
    } else {
      return { error: 'Please enter a valid email address' };
    }
  }

  redirect('/dashboard');
}

/**
 * Handle user registration
 */
export async function registerAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;

  if (!email || !password || !fullName) {
    return { error: 'All fields are required' };
  }

  const supabaseServer = createServerClient();

  if (supabaseServer) {
    const { data, error } = await supabaseServer.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      return { error: error.message };
    }

    if (data.session) {
      const cookieStore = await cookies();
      cookieStore.set('growthpilot-session', data.session.access_token, {
        path: '/',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
      });
    } else {
      return { message: 'Registration successful! Please check your email for verification.' };
    }
  } else {
    // Mock registration bypass
    console.log('No Supabase client available, simulating registration');
    const cookieStore = await cookies();
    cookieStore.set('growthpilot-session', 'mock-session-token-12345', {
      path: '/',
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    });
  }

  redirect('/dashboard');
}

/**
 * Handle user logout
 */
export async function logoutAction() {
  const supabaseServer = createServerClient();
  if (supabaseServer) {
    await supabaseServer.auth.signOut();
  }

  const cookieStore = await cookies();
  cookieStore.delete('growthpilot-session');
  redirect('/login');
}
