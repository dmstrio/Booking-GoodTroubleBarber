import { e as createComponent, r as renderTemplate, k as defineScriptVars, g as addAttribute, l as renderHead } from '../chunks/astro/server_D_NhA4It.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                 */
import { g as getJakartaDates, N as NIGHT_SESSIONS } from '../chunks/constants_C0FusqBq.mjs';
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Admin = createComponent(async ($$result, $$props, $$slots) => {
  const dates = getJakartaDates(7);
  return renderTemplate(_a || (_a = __template(['<html lang="id"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="robots" content="noindex, nofollow"><title>Admin Jadwal \u2014 GOOD TROUBLE BARBER</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">', '</head> <body class="grain-bg min-h-screen bg-[#090909] text-white antialiased"> <!-- PIN SCREEN --> <div id="pin-screen" class="flex min-h-screen items-center justify-center px-4"> <div class="w-full max-w-sm rounded-sm border border-[#262626] bg-[#111111] p-6"> <p class="text-xs font-extrabold tracking-widest text-[#FFD100] uppercase">\nKAPSTER CONTROL PANEL\n</p> <h1 class="font-display mt-1 text-3xl uppercase text-white">GOOD TROUBLE ADMIN</h1> <p class="mt-2 text-xs text-[#9E9E9E]">\nMasukkan PIN Kapster untuk mengelola jadwal 7 hari ke depan.\n</p> <form id="pin-form" class="mt-5 space-y-4"> <input id="pin-input" type="password" inputmode="numeric" required placeholder="Masukkan PIN..." class="tabular-nums w-full rounded-sm border border-[#262626] bg-[#090909] px-4 py-3 text-center text-lg font-bold tracking-widest text-white focus:border-[#FFD100] focus:outline-none"> <p id="pin-error" class="hidden text-xs text-red-400"></p> <button type="submit" id="pin-submit" class="w-full rounded-sm bg-[#FFD100] py-3 text-xs font-extrabold tracking-wider text-black">\nBUKA JADWAL \u2192\n</button> </form> </div> </div> <!-- ADMIN DASHBOARD --> <div id="admin-dashboard" class="hidden mx-auto max-w-4xl px-4 py-8 sm:px-6"> <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-5"> <div> <p class="text-xs font-extrabold tracking-widest text-[#FFD100] uppercase">\nKAPSTER CONTROL PANEL\n</p> <h1 class="font-display text-3xl uppercase text-white">JADWAL & BOOKING</h1> </div> <div class="flex items-center gap-3"> <a href="/" class="rounded-sm border border-[#262626] bg-[#111111] px-3.5 py-2 text-xs font-bold text-white hover:border-[#FFD100]">\n\u2190 HALAMAN UTAMA\n</a> <button type="button" id="logout-btn" class="rounded-sm border border-red-500/40 bg-red-950/30 px-3.5 py-2 text-xs font-bold text-red-300 hover:bg-red-950/60">\nGANTI PIN / LOGOUT\n</button> </div> </div> <!-- 7-Day Tabs --> <div class="mt-6 flex gap-2.5 overflow-x-auto pb-2" id="admin-date-tabs"> ', ' </div> <!-- Day Summary & Lock Full Day --> <div class="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#262626] bg-[#111111] p-4"> <div> <p class="text-xs text-[#9E9E9E]">Total Estimasi Pendapatan Hari Ini</p> <p id="daily-revenue" class="tabular-nums font-display text-2xl text-[#FFD100]">\nIDR 0\n</p> </div> <button type="button" id="lock-full-day-btn" class="rounded-sm bg-[#FFD100] px-4 py-2.5 text-xs font-extrabold tracking-wider text-black hover:opacity-90">\nTUTUP SEHARIAN (LOCK FULL DAY)\n</button> </div> <!-- 4 Session Cards --> <div id="admin-slots-container" class="mt-6 grid gap-4 sm:grid-cols-2"></div> </div> <script>(function(){', `
      const PIN_KEY = 'gt_admin_pin';
      const pinScreen = document.getElementById('pin-screen');
      const adminDashboard = document.getElementById('admin-dashboard');
      const pinForm = document.getElementById('pin-form');
      const pinInput = document.getElementById('pin-input');
      const pinError = document.getElementById('pin-error');
      const logoutBtn = document.getElementById('logout-btn');
      const dateTabs = document.querySelectorAll('.admin-date-tab');
      const slotsContainer = document.getElementById('admin-slots-container');
      const dailyRevenueEl = document.getElementById('daily-revenue');
      const lockFullDayBtn = document.getElementById('lock-full-day-btn');

      let activeDate = dates[0].dateStr;
      let bookings = [];

      function formatIDR(num) {
        return 'IDR ' + Number(num || 0).toLocaleString('id-ID');
      }

      function getPin() {
        return localStorage.getItem(PIN_KEY) || '';
      }

      async function verifyAndLoad(pin) {
        const res = await fetch('/api/admin-slot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'verify', pin }),
        });
        if (!res.ok) return false;
        localStorage.setItem(PIN_KEY, pin);
        pinScreen.classList.add('hidden');
        adminDashboard.classList.remove('hidden');
        await fetchBookings();
        return true;
      }

      async function fetchBookings() {
        const res = await fetch('/api/admin-slot', {
          headers: { 'x-admin-pin': getPin() },
        });
        if (res.status === 401) {
          localStorage.removeItem(PIN_KEY);
          adminDashboard.classList.add('hidden');
          pinScreen.classList.remove('hidden');
          return;
        }
        const data = await res.json();
        bookings = data.bookings || [];
        renderAdmin();
      }

      async function slotAction(payload) {
        const res = await fetch('/api/admin-slot', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-pin': getPin(),
          },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          await fetchBookings();
        } else {
          const err = await res.json();
          alert(err.error || 'Gagal memproses aksi.');
        }
      }

      function renderAdmin() {
        // Update tab counts
        dateTabs.forEach((tab) => {
          const d = tab.dataset.date;
          const count = bookings.filter((b) => b.booking_date === d).length;
          const badge = tab.querySelector(\`[data-tab-count="\${d}"]\`);
          if (badge) badge.textContent = \`\${count}/4 TERISI\`;
        });

        const dayBookings = bookings.filter((b) => b.booking_date === activeDate);
        const revenue = dayBookings
          .filter((b) => b.status === 'booked')
          .reduce((sum, b) => sum + Number(b.total_price || 0), 0);
        dailyRevenueEl.textContent = formatIDR(revenue);

        slotsContainer.innerHTML = '';
        sessions.forEach((session) => {
          const b = dayBookings.find((item) => item.session_time === session.time);
          const card = document.createElement('div');
          card.className = 'rounded-sm border border-[#262626] bg-[#111111] p-5 flex flex-col justify-between gap-4';

          if (!b) {
            card.innerHTML = \`
              <div>
                <div class="flex items-center justify-between">
                  <span class="tabular-nums font-display text-2xl text-white">\${session.label}</span>
                  <span class="rounded-sm bg-[#090909] border border-[#262626] px-2.5 py-1 text-[10px] font-extrabold text-[#FFD100]">AVAILABLE</span>
                </div>
                <p class="mt-2 text-xs text-[#9E9E9E]">Kursi kosong \xB7 Siap dipesan</p>
              </div>
              <button type="button" data-lock="\${session.time}" class="w-full rounded-sm border border-[#262626] bg-[#090909] py-2.5 text-xs font-bold text-white hover:border-[#FFD100] hover:text-[#FFD100]">
                KUNCI SLOT MANUAL (WALK-IN)
              </button>
            \`;
            card.querySelector('[data-lock]').addEventListener('click', () => {
              slotAction({
                action: 'lock',
                booking_date: activeDate,
                session_time: session.time,
              });
            });
          } else if (b.status === 'locked_by_barber') {
            card.innerHTML = \`
              <div>
                <div class="flex items-center justify-between">
                  <span class="tabular-nums font-display text-2xl text-[#9E9E9E]">\${session.label}</span>
                  <span class="rounded-sm bg-[#262626] px-2.5 py-1 text-[10px] font-extrabold text-white">LOCKED</span>
                </div>
                <p class="mt-2 text-xs text-[#9E9E9E]">\${b.customer_name || 'Dikunci manual oleh kapster'}</p>
              </div>
              <button type="button" data-unlock="\${session.time}" class="w-full rounded-sm border border-[#FFD100]/50 bg-[#090909] py-2.5 text-xs font-bold text-[#FFD100] hover:bg-[#FFD100] hover:text-black">
                BUKA SLOT JADWAL
              </button>
            \`;
            card.querySelector('[data-unlock]').addEventListener('click', () => {
              slotAction({
                action: 'unlock',
                booking_date: activeDate,
                session_time: session.time,
              });
            });
          } else {
            const addonsStr = b.addons && b.addons.length > 0 ? \` + \${b.addons.join(', ')}\` : '';
            card.className = 'rounded-sm border border-[#FFD100]/60 bg-[#111111] p-5 flex flex-col justify-between gap-4';
            card.innerHTML = \`
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="tabular-nums font-display text-2xl text-white">\${session.label}</span>
                  <span class="tabular-nums rounded-sm bg-[#FFD100] px-2.5 py-1 text-[11px] font-extrabold text-black">\${b.booking_code}</span>
                </div>
                <p class="mt-3 text-base font-bold text-white">\${b.customer_name}</p>
                <p class="tabular-nums text-xs text-[#9E9E9E]">+\${b.customer_wa}</p>
                <p class="mt-2 text-xs font-semibold text-[#FFD100]">\${b.main_service}\${addonsStr}</p>
                <p class="tabular-nums mt-1 text-sm font-extrabold text-white">\${formatIDR(b.total_price)}</p>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <a href="https://wa.me/\${b.customer_wa}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center rounded-sm bg-emerald-500 py-2.5 text-xs font-extrabold text-black hover:bg-emerald-400">
                  CHAT WA
                </a>
                <button type="button" data-cancel="\${session.time}" class="rounded-sm border border-red-500/50 bg-red-950/40 py-2.5 text-xs font-extrabold text-red-300 hover:bg-red-900/60">
                  BATALKAN BOOKING
                </button>
              </div>
            \`;
            card.querySelector('[data-cancel]').addEventListener('click', () => {
              if (confirm(\`Batalkan booking \${b.booking_code} (\${b.customer_name})?\`)) {
                slotAction({
                  action: 'cancel',
                  booking_date: activeDate,
                  session_time: session.time,
                });
              }
            });
          }

          slotsContainer.appendChild(card);
        });
      }

      dateTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          dateTabs.forEach((t) => {
            t.classList.remove('border-[#FFD100]', 'bg-[#FFD100]', 'text-black');
            t.classList.add('border-[#262626]', 'bg-[#111111]', 'text-white');
          });
          tab.classList.remove('border-[#262626]', 'bg-[#111111]', 'text-white');
          tab.classList.add('border-[#FFD100]', 'bg-[#FFD100]', 'text-black');
          activeDate = tab.dataset.date;
          renderAdmin();
        });
      });

      lockFullDayBtn.addEventListener('click', () => {
        if (confirm(\`Tutup semua slot yang masih kosong pada tanggal \${activeDate}?\`)) {
          slotAction({ action: 'lock_day', booking_date: activeDate });
        }
      });

      pinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        pinError.classList.add('hidden');
        const ok = await verifyAndLoad(pinInput.value);
        if (!ok) {
          pinError.textContent = 'PIN salah. Silakan coba lagi.';
          pinError.classList.remove('hidden');
        }
      });

      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem(PIN_KEY);
        pinInput.value = '';
        adminDashboard.classList.add('hidden');
        pinScreen.classList.remove('hidden');
      });

      const savedPin = getPin();
      if (savedPin) {
        verifyAndLoad(savedPin);
      }
    })();<\/script> </body> </html>`], ['<html lang="id"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="robots" content="noindex, nofollow"><title>Admin Jadwal \u2014 GOOD TROUBLE BARBER</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">', '</head> <body class="grain-bg min-h-screen bg-[#090909] text-white antialiased"> <!-- PIN SCREEN --> <div id="pin-screen" class="flex min-h-screen items-center justify-center px-4"> <div class="w-full max-w-sm rounded-sm border border-[#262626] bg-[#111111] p-6"> <p class="text-xs font-extrabold tracking-widest text-[#FFD100] uppercase">\nKAPSTER CONTROL PANEL\n</p> <h1 class="font-display mt-1 text-3xl uppercase text-white">GOOD TROUBLE ADMIN</h1> <p class="mt-2 text-xs text-[#9E9E9E]">\nMasukkan PIN Kapster untuk mengelola jadwal 7 hari ke depan.\n</p> <form id="pin-form" class="mt-5 space-y-4"> <input id="pin-input" type="password" inputmode="numeric" required placeholder="Masukkan PIN..." class="tabular-nums w-full rounded-sm border border-[#262626] bg-[#090909] px-4 py-3 text-center text-lg font-bold tracking-widest text-white focus:border-[#FFD100] focus:outline-none"> <p id="pin-error" class="hidden text-xs text-red-400"></p> <button type="submit" id="pin-submit" class="w-full rounded-sm bg-[#FFD100] py-3 text-xs font-extrabold tracking-wider text-black">\nBUKA JADWAL \u2192\n</button> </form> </div> </div> <!-- ADMIN DASHBOARD --> <div id="admin-dashboard" class="hidden mx-auto max-w-4xl px-4 py-8 sm:px-6"> <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-5"> <div> <p class="text-xs font-extrabold tracking-widest text-[#FFD100] uppercase">\nKAPSTER CONTROL PANEL\n</p> <h1 class="font-display text-3xl uppercase text-white">JADWAL & BOOKING</h1> </div> <div class="flex items-center gap-3"> <a href="/" class="rounded-sm border border-[#262626] bg-[#111111] px-3.5 py-2 text-xs font-bold text-white hover:border-[#FFD100]">\n\u2190 HALAMAN UTAMA\n</a> <button type="button" id="logout-btn" class="rounded-sm border border-red-500/40 bg-red-950/30 px-3.5 py-2 text-xs font-bold text-red-300 hover:bg-red-950/60">\nGANTI PIN / LOGOUT\n</button> </div> </div> <!-- 7-Day Tabs --> <div class="mt-6 flex gap-2.5 overflow-x-auto pb-2" id="admin-date-tabs"> ', ' </div> <!-- Day Summary & Lock Full Day --> <div class="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#262626] bg-[#111111] p-4"> <div> <p class="text-xs text-[#9E9E9E]">Total Estimasi Pendapatan Hari Ini</p> <p id="daily-revenue" class="tabular-nums font-display text-2xl text-[#FFD100]">\nIDR 0\n</p> </div> <button type="button" id="lock-full-day-btn" class="rounded-sm bg-[#FFD100] px-4 py-2.5 text-xs font-extrabold tracking-wider text-black hover:opacity-90">\nTUTUP SEHARIAN (LOCK FULL DAY)\n</button> </div> <!-- 4 Session Cards --> <div id="admin-slots-container" class="mt-6 grid gap-4 sm:grid-cols-2"></div> </div> <script>(function(){', `
      const PIN_KEY = 'gt_admin_pin';
      const pinScreen = document.getElementById('pin-screen');
      const adminDashboard = document.getElementById('admin-dashboard');
      const pinForm = document.getElementById('pin-form');
      const pinInput = document.getElementById('pin-input');
      const pinError = document.getElementById('pin-error');
      const logoutBtn = document.getElementById('logout-btn');
      const dateTabs = document.querySelectorAll('.admin-date-tab');
      const slotsContainer = document.getElementById('admin-slots-container');
      const dailyRevenueEl = document.getElementById('daily-revenue');
      const lockFullDayBtn = document.getElementById('lock-full-day-btn');

      let activeDate = dates[0].dateStr;
      let bookings = [];

      function formatIDR(num) {
        return 'IDR ' + Number(num || 0).toLocaleString('id-ID');
      }

      function getPin() {
        return localStorage.getItem(PIN_KEY) || '';
      }

      async function verifyAndLoad(pin) {
        const res = await fetch('/api/admin-slot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'verify', pin }),
        });
        if (!res.ok) return false;
        localStorage.setItem(PIN_KEY, pin);
        pinScreen.classList.add('hidden');
        adminDashboard.classList.remove('hidden');
        await fetchBookings();
        return true;
      }

      async function fetchBookings() {
        const res = await fetch('/api/admin-slot', {
          headers: { 'x-admin-pin': getPin() },
        });
        if (res.status === 401) {
          localStorage.removeItem(PIN_KEY);
          adminDashboard.classList.add('hidden');
          pinScreen.classList.remove('hidden');
          return;
        }
        const data = await res.json();
        bookings = data.bookings || [];
        renderAdmin();
      }

      async function slotAction(payload) {
        const res = await fetch('/api/admin-slot', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-pin': getPin(),
          },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          await fetchBookings();
        } else {
          const err = await res.json();
          alert(err.error || 'Gagal memproses aksi.');
        }
      }

      function renderAdmin() {
        // Update tab counts
        dateTabs.forEach((tab) => {
          const d = tab.dataset.date;
          const count = bookings.filter((b) => b.booking_date === d).length;
          const badge = tab.querySelector(\\\`[data-tab-count="\\\${d}"]\\\`);
          if (badge) badge.textContent = \\\`\\\${count}/4 TERISI\\\`;
        });

        const dayBookings = bookings.filter((b) => b.booking_date === activeDate);
        const revenue = dayBookings
          .filter((b) => b.status === 'booked')
          .reduce((sum, b) => sum + Number(b.total_price || 0), 0);
        dailyRevenueEl.textContent = formatIDR(revenue);

        slotsContainer.innerHTML = '';
        sessions.forEach((session) => {
          const b = dayBookings.find((item) => item.session_time === session.time);
          const card = document.createElement('div');
          card.className = 'rounded-sm border border-[#262626] bg-[#111111] p-5 flex flex-col justify-between gap-4';

          if (!b) {
            card.innerHTML = \\\`
              <div>
                <div class="flex items-center justify-between">
                  <span class="tabular-nums font-display text-2xl text-white">\\\${session.label}</span>
                  <span class="rounded-sm bg-[#090909] border border-[#262626] px-2.5 py-1 text-[10px] font-extrabold text-[#FFD100]">AVAILABLE</span>
                </div>
                <p class="mt-2 text-xs text-[#9E9E9E]">Kursi kosong \xB7 Siap dipesan</p>
              </div>
              <button type="button" data-lock="\\\${session.time}" class="w-full rounded-sm border border-[#262626] bg-[#090909] py-2.5 text-xs font-bold text-white hover:border-[#FFD100] hover:text-[#FFD100]">
                KUNCI SLOT MANUAL (WALK-IN)
              </button>
            \\\`;
            card.querySelector('[data-lock]').addEventListener('click', () => {
              slotAction({
                action: 'lock',
                booking_date: activeDate,
                session_time: session.time,
              });
            });
          } else if (b.status === 'locked_by_barber') {
            card.innerHTML = \\\`
              <div>
                <div class="flex items-center justify-between">
                  <span class="tabular-nums font-display text-2xl text-[#9E9E9E]">\\\${session.label}</span>
                  <span class="rounded-sm bg-[#262626] px-2.5 py-1 text-[10px] font-extrabold text-white">LOCKED</span>
                </div>
                <p class="mt-2 text-xs text-[#9E9E9E]">\\\${b.customer_name || 'Dikunci manual oleh kapster'}</p>
              </div>
              <button type="button" data-unlock="\\\${session.time}" class="w-full rounded-sm border border-[#FFD100]/50 bg-[#090909] py-2.5 text-xs font-bold text-[#FFD100] hover:bg-[#FFD100] hover:text-black">
                BUKA SLOT JADWAL
              </button>
            \\\`;
            card.querySelector('[data-unlock]').addEventListener('click', () => {
              slotAction({
                action: 'unlock',
                booking_date: activeDate,
                session_time: session.time,
              });
            });
          } else {
            const addonsStr = b.addons && b.addons.length > 0 ? \\\` + \\\${b.addons.join(', ')}\\\` : '';
            card.className = 'rounded-sm border border-[#FFD100]/60 bg-[#111111] p-5 flex flex-col justify-between gap-4';
            card.innerHTML = \\\`
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="tabular-nums font-display text-2xl text-white">\\\${session.label}</span>
                  <span class="tabular-nums rounded-sm bg-[#FFD100] px-2.5 py-1 text-[11px] font-extrabold text-black">\\\${b.booking_code}</span>
                </div>
                <p class="mt-3 text-base font-bold text-white">\\\${b.customer_name}</p>
                <p class="tabular-nums text-xs text-[#9E9E9E]">+\\\${b.customer_wa}</p>
                <p class="mt-2 text-xs font-semibold text-[#FFD100]">\\\${b.main_service}\\\${addonsStr}</p>
                <p class="tabular-nums mt-1 text-sm font-extrabold text-white">\\\${formatIDR(b.total_price)}</p>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <a href="https://wa.me/\\\${b.customer_wa}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center rounded-sm bg-emerald-500 py-2.5 text-xs font-extrabold text-black hover:bg-emerald-400">
                  CHAT WA
                </a>
                <button type="button" data-cancel="\\\${session.time}" class="rounded-sm border border-red-500/50 bg-red-950/40 py-2.5 text-xs font-extrabold text-red-300 hover:bg-red-900/60">
                  BATALKAN BOOKING
                </button>
              </div>
            \\\`;
            card.querySelector('[data-cancel]').addEventListener('click', () => {
              if (confirm(\\\`Batalkan booking \\\${b.booking_code} (\\\${b.customer_name})?\\\`)) {
                slotAction({
                  action: 'cancel',
                  booking_date: activeDate,
                  session_time: session.time,
                });
              }
            });
          }

          slotsContainer.appendChild(card);
        });
      }

      dateTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          dateTabs.forEach((t) => {
            t.classList.remove('border-[#FFD100]', 'bg-[#FFD100]', 'text-black');
            t.classList.add('border-[#262626]', 'bg-[#111111]', 'text-white');
          });
          tab.classList.remove('border-[#262626]', 'bg-[#111111]', 'text-white');
          tab.classList.add('border-[#FFD100]', 'bg-[#FFD100]', 'text-black');
          activeDate = tab.dataset.date;
          renderAdmin();
        });
      });

      lockFullDayBtn.addEventListener('click', () => {
        if (confirm(\\\`Tutup semua slot yang masih kosong pada tanggal \\\${activeDate}?\\\`)) {
          slotAction({ action: 'lock_day', booking_date: activeDate });
        }
      });

      pinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        pinError.classList.add('hidden');
        const ok = await verifyAndLoad(pinInput.value);
        if (!ok) {
          pinError.textContent = 'PIN salah. Silakan coba lagi.';
          pinError.classList.remove('hidden');
        }
      });

      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem(PIN_KEY);
        pinInput.value = '';
        adminDashboard.classList.add('hidden');
        pinScreen.classList.remove('hidden');
      });

      const savedPin = getPin();
      if (savedPin) {
        verifyAndLoad(savedPin);
      }
    })();<\/script> </body> </html>`])), renderHead(), dates.map((d, i) => renderTemplate`<button type="button"${addAttribute(d.dateStr, "data-date")}${addAttribute(d.fullLabel, "data-full-label")}${addAttribute(`admin-date-tab flex min-w-[110px] flex-col items-center rounded-sm border p-3 text-center transition-all ${i === 0 ? "border-[#FFD100] bg-[#FFD100] text-black" : "border-[#262626] bg-[#111111] text-white hover:border-[#FFD100]/60"}`, "class")}> <span class="text-[11px] font-bold uppercase opacity-80">${d.dayLabel}</span> <span class="tabular-nums text-sm font-extrabold">${d.shortDate}</span> <span${addAttribute(d.dateStr, "data-tab-count")}${addAttribute(`mt-1.5 rounded-sm px-2 py-0.5 text-[10px] font-extrabold ${i === 0 ? "bg-black text-[#FFD100]" : "bg-[#090909] text-[#FFD100]"}`, "class")}>
0/4 TERISI
</span> </button>`), defineScriptVars({ dates, sessions: NIGHT_SESSIONS }));
}, "C:/laragon/www/goodtroublebarber/src/pages/admin.astro", void 0);

const $$file = "C:/laragon/www/goodtroublebarber/src/pages/admin.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Admin,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
