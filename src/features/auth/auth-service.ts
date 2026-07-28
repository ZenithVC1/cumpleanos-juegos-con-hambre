import { getSupabaseClient } from '../../lib/supabase';

const supabase = getSupabaseClient();

export interface RegisterData {
  email: string;
  password: string;
  displayName: string;
}

export async function signIn(email: string, password: string) {
  return supabase.auth.signInWithPassword({
    email,
    password,
  });
}

export async function register({
  email,
  password,
  displayName,
}: RegisterData) {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: displayName,
      },
    },
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}