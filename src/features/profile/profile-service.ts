import { getSupabaseClient } from '../../lib/supabase';

const supabase = getSupabaseClient();

export interface Profile {
  id: string;
  username: string;
  display_name: string;
  birthday_day: number | null;
  birthday_month: number | null;
  role: 'admin' | 'member';
  is_active: boolean;
  is_visible: boolean;
  created_at: string;
}

export async function getMyProfile() {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      data: null,
      error: authError,
    };
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle<Profile>();

  return {
    data,
    error,
  };
}

export async function updateBirthday(
  day: number,
  month: number
) {
  const { data: profile, error } = await getMyProfile();

  if (error || !profile) {
    throw new Error('No fue posible cargar el perfil.');
  }

  return supabase.rpc('update_my_profile', {
    p_display_name: profile.display_name,
    p_birthday_day: day,
    p_birthday_month: month,
  });
}

export async function getProfiles() {
  return supabase
    .from('profiles')
    .select(`
      id,
      username,
      display_name,
      birthday_day,
      birthday_month,
      role,
      is_active,
      is_visible,
      created_at
    `)
    .order('display_name');
}

export async function getVisibleProfiles() {
  return supabase
    .from('profiles')
    .select(`
      id,
      username,
      display_name,
      birthday_day,
      birthday_month,
      role,
      is_active,
      is_visible,
      created_at
    `)
    .eq('is_active', true)
    .eq('is_visible', true)
    .order('display_name');
}

export async function updateProfileRole(
  id: string,
  role: 'admin' | 'member'
) {
  return supabase
    .from('profiles')
    .update({
      role,
    })
    .eq('id', id);
}

export async function updateProfileBirthday(
  id: string,
  day: number,
  month: number
) {
  return supabase
    .from('profiles')
    .update({
      birthday_day: day,
      birthday_month: month,
    })
    .eq('id', id);
}

export async function updateProfileStatus(
  id: string,
  isActive: boolean
) {
  return supabase
    .from('profiles')
    .update({
      is_active: isActive,
    })
    .eq('id', id);
}

export async function updateProfile(
  id: string,
  updates: {
    role: 'admin' | 'member';
    birthday_day: number;
    birthday_month: number;
    is_active: boolean;
    is_visible?: boolean;
  }
) {
  return supabase
    .from('profiles')
    .update(updates)
    .eq('id', id);
}