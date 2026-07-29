import type { Profile } from '../profile/profile-service';

export function isAdmin(profile: Profile | null): boolean {
  return profile?.role === 'admin' && profile.is_active;
}

export function canManageUsers(profile: Profile | null): boolean {
  return isAdmin(profile);
}

export function canEditOwnProfile(profile: Profile | null): boolean {
  return profile !== null && profile.is_active;
}

export function canViewAdminPanel(profile: Profile | null): boolean {
  return isAdmin(profile);
}