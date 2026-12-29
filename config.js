import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export const SUPABASE_URL = 'https://umuybgmvbiyoczmxyahj.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_sO4gX6aUPCibu3W0ZuMAMA_rRVNo63S';
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export function getLang() {
  const l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('talbia_lang') || 'ar';
  return ['ar', 'fr', 'en'].includes(l) ? l : 'ar';
}
