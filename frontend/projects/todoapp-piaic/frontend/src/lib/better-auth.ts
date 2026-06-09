"use client";

import { createAuthClient } from "better-auth/react";

// Configure the Better Auth client
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
});

// Export commonly used methods
export const {
  signIn,
  signUp,
  signOut,
  getSession,
  useSession,
} = authClient;

// Type definitions for Better Auth responses
export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  image?: string;
}

export interface Session {
  token: string;
  user: AuthUser;
}

// Helper to get JWT token from session
export async function getToken(): Promise<string | null> {
  try {
    const session = await getSession();
    if (session?.data?.session) {
      return session.data.session.id;
    }
    // Try to get from cookie or local storage fallback
    if (typeof window !== 'undefined') {
      return localStorage.getItem('better-auth.session_token');
    }
    return null;
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
}

// Helper to get current user ID
export async function getCurrentUserId(): Promise<string | null> {
  try {
    const session = await getSession();
    return session?.data?.user?.id || null;
  } catch (error) {
    console.error('Error getting user ID:', error);
    return null;
  }
}
