import { getSupabaseClient } from '../../lib/supabase';

const supabase = getSupabaseClient();

export async function getDashboardData() {
  const { count } = await supabase
    .from('profiles')
    .select('*', {
      count: 'exact',
      head: true,
    });

  return {
    memberCount: count ?? 0,
  };
}