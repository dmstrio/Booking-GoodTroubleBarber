import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../lib/supabase';
import {
  ADDON_SERVICES,
  MAIN_SERVICES,
  NIGHT_SESSIONS,
  formatIDR,
} from '../../lib/constants';

function normalizeWa(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

function generateBookingCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'GT-';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function formatDateIndo(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

async function sendResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    subject: string;
    html: string;
  }
) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Resend API error (${res.status}): ${text}`);
  }
  return res.json();
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const bookingDate = String(body.booking_date ?? '').trim();
    const sessionTime = String(body.session_time ?? '').trim();
    const customerName = String(body.customer_name ?? '').trim();
    const customerWaRaw = String(body.customer_wa ?? '').trim();
    const customerEmail = body.customer_email
      ? String(body.customer_email).trim()
      : null;
    const mainServiceName = String(body.main_service ?? '').trim();
    const addonsInput: string[] = Array.isArray(body.addons)
      ? body.addons.map((a: unknown) => String(a).trim())
      : [];

    if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
      return new Response(JSON.stringify({ error: 'Tanggal booking tidak valid.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const validSession = NIGHT_SESSIONS.find((s) => s.time === sessionTime);
    if (!validSession) {
      return new Response(JSON.stringify({ error: 'Jam sesi tidak valid.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!customerName || customerName.length < 2) {
      return new Response(
        JSON.stringify({ error: 'Nama panggilan wajib diisi (minimal 2 karakter).' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const customerWa = normalizeWa(customerWaRaw);
    if (customerWa.length < 10 || customerWa.length > 15) {
      return new Response(
        JSON.stringify({ error: 'Nomor WhatsApp tidak valid.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const mainService = MAIN_SERVICES.find(
      (s) => s.name.toLowerCase() === mainServiceName.toLowerCase() || s.id === mainServiceName
    );
    if (!mainService) {
      return new Response(
        JSON.stringify({ error: 'Layanan utama tidak ditemukan.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const selectedAddons = ADDON_SERVICES.filter(
      (a) =>
        addonsInput.includes(a.name) ||
        addonsInput.includes(a.id)
    );

    const totalPrice =
      mainService.price +
      selectedAddons.reduce((sum, addon) => sum + addon.price, 0);

    const bookingCode = generateBookingCode();
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from('bookings')
      .insert({
        booking_code: bookingCode,
        booking_date: bookingDate,
        session_time: validSession.time,
        customer_name: customerName,
        customer_wa: customerWa,
        customer_email: customerEmail || null,
        main_service: mainService.name,
        addons: selectedAddons.map((a) => a.name),
        total_price: totalPrice,
        status: 'booked',
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        return new Response(
          JSON.stringify({
            error:
              'Maaf, slot ini baru saja dikunci pelanggan lain. Silakan pilih jam atau tanggal lain.',
          }),
          { status: 409, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const origin = new URL(request.url).origin;
    const resendApiKey =
      import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
    const barberEmail =
      import.meta.env.BARBER_EMAIL ?? process.env.BARBER_EMAIL;
    const senderEmail =
      import.meta.env.SENDER_EMAIL ?? process.env.SENDER_EMAIL;

    const dateFormatted = formatDateIndo(bookingDate);
    const addonText =
      selectedAddons.length > 0
        ? selectedAddons.map((a) => a.name).join(', ')
        : 'Tidak ada add-on';
    const totalFormatted = formatIDR(totalPrice);

    if (resendApiKey && senderEmail) {
      const emailTasks: Promise<unknown>[] = [];

      if (barberEmail) {
        const barberHtml = `
          <div style="background:#090909;color:#ffffff;font-family:Arial,sans-serif;padding:24px;border:2px solid #FFD100;max-width:560px;margin:0 auto;">
            <div style="border-bottom:2px solid #262626;padding-bottom:16px;margin-bottom:20px;">
              <span style="background:#FFD100;color:#000000;font-weight:900;padding:4px 10px;font-size:12px;letter-spacing:1px;">NEW BOOKING ALERT</span>
              <h1 style="margin:12px 0 4px;font-size:24px;letter-spacing:1px;color:#FFD100;">GOOD TROUBLE BARBER</h1>
              <p style="margin:0;color:#9E9E9E;font-size:13px;">Bintaro · 1 Chair Private Session</p>
            </div>
            <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
              <tr><td style="padding:8px 0;color:#9E9E9E;">Kode Booking</td><td style="padding:8px 0;font-weight:bold;color:#FFD100;">${bookingCode}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Tanggal</td><td style="padding:8px 0;font-weight:bold;">${dateFormatted}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Jam Sesi</td><td style="padding:8px 0;font-weight:bold;">${validSession.label} (${validSession.sessionNumber})</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Nama Pemesan</td><td style="padding:8px 0;font-weight:bold;">${customerName}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Nomor WA</td><td style="padding:8px 0;font-weight:bold;">+${customerWa}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Layanan Utama</td><td style="padding:8px 0;font-weight:bold;">${mainService.name}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Add-Ons</td><td style="padding:8px 0;">${addonText}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;border-top:1px solid #262626;">Total Tagihan</td><td style="padding:8px 0;font-weight:bold;color:#FFD100;font-size:18px;border-top:1px solid #262626;">${totalFormatted}</td></tr>
            </table>
            <div style="margin-top:20px;">
              <a href="https://wa.me/${customerWa}" style="display:inline-block;background:#FFD100;color:#000000;text-decoration:none;font-weight:900;padding:12px 18px;margin-right:10px;margin-bottom:10px;font-size:13px;">CHAT WA PELANGGAN →</a>
              <a href="${origin}/admin" style="display:inline-block;background:#111111;color:#FFFFFF;border:1px solid #FFD100;text-decoration:none;font-weight:700;padding:12px 18px;font-size:13px;">BUKA HALAMAN ADMIN JADWAL</a>
            </div>
          </div>
        `;
        emailTasks.push(
          sendResendEmail(resendApiKey, {
            from: `Good Trouble Barber <${senderEmail}>`,
            to: [barberEmail],
            subject: `[${bookingCode}] Booking Baru: ${customerName} (${validSession.label})`,
            html: barberHtml,
          })
        );
      }

      if (customerEmail) {
        const customerHtml = `
          <div style="background:#090909;color:#ffffff;font-family:Arial,sans-serif;padding:24px;border:2px solid #FFD100;max-width:560px;margin:0 auto;">
            <div style="border-bottom:2px dashed #262626;padding-bottom:16px;margin-bottom:20px;">
              <span style="background:#FFD100;color:#000000;font-weight:900;padding:4px 10px;font-size:12px;letter-spacing:1px;">DIGITAL BOOKING PASS</span>
              <h1 style="margin:12px 0 4px;font-size:24px;letter-spacing:1px;color:#FFD100;">GOOD TROUBLE BARBER</h1>
              <p style="margin:0;color:#9E9E9E;font-size:13px;">Bintaro · 1 Chair Private Session, Zero Queue</p>
            </div>
            <p style="margin:0 0 16px;font-size:14px;">Halo <strong>${customerName}</strong>, slot potong rambutmu sudah terkunci!</p>
            <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
              <tr><td style="padding:8px 0;color:#9E9E9E;">Kode Booking</td><td style="padding:8px 0;font-weight:bold;color:#FFD100;font-size:18px;">${bookingCode}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Tanggal</td><td style="padding:8px 0;font-weight:bold;">${dateFormatted}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Jam Sesi</td><td style="padding:8px 0;font-weight:bold;">${validSession.label} (${validSession.sessionNumber})</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Layanan</td><td style="padding:8px 0;font-weight:bold;">${mainService.name}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;">Add-Ons</td><td style="padding:8px 0;">${addonText}</td></tr>
              <tr><td style="padding:8px 0;color:#9E9E9E;border-top:1px solid #262626;">Total Harga</td><td style="padding:8px 0;font-weight:bold;color:#FFD100;font-size:18px;border-top:1px solid #262626;">${totalFormatted}</td></tr>
            </table>
            <div style="background:#111111;border:1px solid #262626;padding:12px;font-size:12px;color:#9E9E9E;">
              <strong style="color:#FFD100;">Info Tepat Waktu:</strong> Toleransi keterlambatan maksimal 10 menit agar sesi berikutnya tetap aman. Datang 5 menit lebih awal sangat disarankan.
            </div>
          </div>
        `;
        emailTasks.push(
          sendResendEmail(resendApiKey, {
            from: `Good Trouble Barber <${senderEmail}>`,
            to: [customerEmail],
            subject: `Digital Booking Pass ${bookingCode} — Good Trouble Barber`,
            html: customerHtml,
          })
        );
      }

      if (emailTasks.length > 0) {
        await Promise.allSettled(emailTasks);
      }
    }

    return new Response(
      JSON.stringify({
        booking: data,
        message: 'Slot berhasil dikunci!',
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : 'Terjadi kesalahan server.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
