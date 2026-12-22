import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../lib/supabase';

export const GET: APIRoute = async () => {
  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('bookings').select('id').limit(1);

    if (error) {
      return new Response(
        JSON.stringify({ ok: false, error: error.message }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ ok: true, timestamp: new Date().toISOString() }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
