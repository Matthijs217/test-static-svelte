export const prerender = true;

import { supabase } from "$lib/supabaseClient";
  export async function load() {
    const { data } = await supabase.from("article").select();
    return {
      article: data ?? [],
    };
  }