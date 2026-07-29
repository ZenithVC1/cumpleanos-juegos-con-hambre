import { getSupabaseClient } from '../../lib/supabase';

const supabase = getSupabaseClient();

export async function getDashboardData() {
  const { count } = await supabase
    .from('profiles')
    .select('*', {
      count: 'exact',
      head: true,
    })
    .eq('is_active', true)
    .eq('is_visible', true);

  return {
    memberCount: count ?? 0,
  };
}