import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../lib/supabase';
import { getJakartaDates } from '../../lib/constants';

export const GET: APIRoute = async () => {
  try {
    const dates = getJakartaDates(7);
    const startDate = dates[0].dateStr;
    const endDate = dates[dates.length - 1].dateStr;

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('bookings')
      .select('booking_date, session_time, status')
      .gte('booking_date', startDate)
      .lte('booking_date', endDate);

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ slots: data ?? [] }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : 'Failed to fetch slots',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
