import { g as getSupabaseAdmin } from '../../chunks/supabase_01YUWAO1.mjs';
export { renderers } from '../../renderers.mjs';

const GET = async () => {
  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("bookings").select("id").limit(1);
    if (error) {
      return new Response(
        JSON.stringify({ ok: false, error: error.message }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
    return new Response(
      JSON.stringify({ ok: true, timestamp: (/* @__PURE__ */ new Date()).toISOString() }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : "Unknown error"
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
