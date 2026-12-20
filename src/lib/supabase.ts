import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const isSupabaseConfigured = Boolean(url && anonKey);
export const supabase = isSupabaseConfigured ? createClient(url!, anonKey!) : null;

export type AppRole = 'super_admin' | 'department_staff' | 'content_editor' | 'read_only';
export const roleLabels: Record<AppRole, string> = {
  super_admin: 'Super Administrator',
  department_staff: 'Department Staff',
  content_editor: 'Content Editor',
  read_only: 'Read Only'
};
