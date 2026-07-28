import { getSupabaseClient } from '../../lib/supabase';

const supabase = getSupabaseClient();

export interface BirthdayMember {
  id: string;
  display_name: string;
  birthday_day: number | null;
  birthday_month: number | null;
}

export async function getBirthdays() {
  return supabase
    .from('profiles')
    .select(`
      id,
      display_name,
      birthday_day,
      birthday_month
    `)
    .not('birthday_day', 'is', null)
    .not('birthday_month', 'is', null);
}