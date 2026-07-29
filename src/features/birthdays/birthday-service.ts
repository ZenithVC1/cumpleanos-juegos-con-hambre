import { getSupabaseClient } from '../../lib/supabase';

const supabase = getSupabaseClient();

export interface BirthdayMember {
  id: string;
  display_name: string;
  birthday_day: number | null;
  birthday_month: number | null;
}

export async function getBirthdays() {
  const result = await supabase
    .from('profiles')
    .select(`
      id,
      display_name,
      birthday_day,
      birthday_month
    `)
    .eq('is_active', true)
    .eq('is_visible', true)
    .not('birthday_day', 'is', null)
    .not('birthday_month', 'is', null)
    .order('birthday_month')
    .order('birthday_day')
    .order('display_name');

  console.log('=== BIRTHDAYS QUERY ===');
  console.log(result);

  return result;
}