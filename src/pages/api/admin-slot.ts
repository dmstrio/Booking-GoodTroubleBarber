import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../lib/supabase';
import { NIGHT_SESSIONS, getJakartaDates } from '../../lib/constants';

async function getExpectedPin(): Promise<string> {
  const envPin = String(import.meta.env.ADMIN_PIN ?? process.env.ADMIN_PIN ?? '').trim();
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('app_settings')
      .select('value')
      .eq('key', 'admin_pin')
      .maybeSingle();
    if (!error && data?.value) {
      return String(data.value).trim();
    }
  } catch {
    // Fallback to env PIN if app_settings table is not created yet
  }
  return envPin;
}

async function verifyPin(pin: string | null | undefined): Promise<boolean> {
  const expectedPin = await getExpectedPin();
  if (!expectedPin) return false;
  return String(pin ?? '').trim() === expectedPin;
}

export const GET: APIRoute = async ({ request }) => {
  const pin = request.headers.get('x-admin-pin');
  if (!(await verifyPin(pin))) {
    return new Response(JSON.stringify({ error: 'PIN Admin tidak valid.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const dates = getJakartaDates(7);
    const startDate = dates[0].dateStr;
    const endDate = dates[dates.length - 1].dateStr;

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .gte('booking_date', startDate)
      .lte('booking_date', endDate)
      .order('booking_date', { ascending: true })
      .order('session_time', { ascending: true });

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ bookings: data ?? [] }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : 'Gagal memuat jadwal.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const pin = request.headers.get('x-admin-pin') ?? body.pin;

    if (!(await verifyPin(pin))) {
      return new Response(JSON.stringify({ error: 'PIN Admin salah.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const action = String(body.action ?? '').trim();

    if (action === 'verify') {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (action === 'change_pin') {
      const oldPin = String(body.old_pin ?? '').trim();
      const newPin = String(body.new_pin ?? '').trim();
      const confirmPin = String(body.confirm_pin ?? '').trim();

      if (!(await verifyPin(oldPin))) {
        return new Response(JSON.stringify({ error: 'PIN lama salah.' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      if (!newPin || newPin.length < 4) {
        return new Response(
          JSON.stringify({ error: 'PIN baru minimal 4 karakter/angka.' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (newPin !== confirmPin) {
        return new Response(
          JSON.stringify({ error: 'Konfirmasi PIN baru tidak cocok.' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const supabase = getSupabaseAdmin();
      const { error } = await supabase
        .from('app_settings')
        .upsert({ key: 'admin_pin', value: newPin }, { onConflict: 'key' });

      if (error) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const bookingDate = String(body.booking_date ?? '').trim();
    const sessionTime = String(body.session_time ?? '').trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
      return new Response(JSON.stringify({ error: 'Tanggal tidak valid.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const supabase = getSupabaseAdmin();

    if (action === 'lock') {
      const { error } = await supabase.from('bookings').insert({
        booking_code: 'LOCKED',
        booking_date: bookingDate,
        session_time: sessionTime,
        customer_name: 'Walk-in / Barber Lock',
        customer_wa: '-',
        customer_email: null,
        main_service: 'Manual Lock',
        addons: [],
        total_price: 0,
        status: 'locked_by_barber',
      });

      if (error) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: error.code === '23505' ? 409 : 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (action === 'unlock' || action === 'cancel') {
      const { error } = await supabase
        .from('bookings')
        .delete()
        .eq('booking_date', bookingDate)
        .eq('session_time', sessionTime);

      if (error) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (action === 'lock_day') {
      const { data: existing, error: fetchError } = await supabase
        .from('bookings')
        .select('session_time')
        .eq('booking_date', bookingDate);

      if (fetchError) {
        return new Response(JSON.stringify({ error: fetchError.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      const takenTimes = new Set((existing ?? []).map((r) => r.session_time));
      const toInsert = NIGHT_SESSIONS.filter((s) => !takenTimes.has(s.time)).map(
        (s) => ({
          booking_code: 'DAYOFF',
          booking_date: bookingDate,
          session_time: s.time,
          customer_name: 'Tutup Seharian',
          customer_wa: '-',
          customer_email: null,
          main_service: 'Barber Day Off',
          addons: [],
          total_price: 0,
          status: 'locked_by_barber',
        })
      );

      if (toInsert.length > 0) {
        const { error: insertError } = await supabase
          .from('bookings')
          .insert(toInsert);
        if (insertError) {
          return new Response(JSON.stringify({ error: insertError.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
          });
        }
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Aksi tidak dikenal.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : 'Terjadi kesalahan server.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
