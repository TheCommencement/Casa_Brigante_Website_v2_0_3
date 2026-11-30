// HAWS order bridge: Stripe Checkout (payment links) -> Printful.
// Secrets (set in Cloudflare): STRIPE_WEBHOOK_SECRET, PRINTFUL_TOKEN.
// Vars: PRINTFUL_STORE_ID, AUTO_CONFIRM ("true" sends paid orders straight to production).

const SITE = "https://thecasabrigante.com/assets/printful/";

// One Stripe payment link per size. Each maps to a Printful catalog variant and its print files.
const PRODUCTS = {
  "plink_1UhVYYJ2OEWJCjHV94IxrQBQ": { size: "XS", variant: 9104, item: "ram-bra" },
  "plink_1UhVYZJ2OEWJCjHVdqpFmuqo": { size: "S", variant: 9105, item: "ram-bra" },
  "plink_1UhVYZJ2OEWJCjHVJwMLzbI8": { size: "M", variant: 9106, item: "ram-bra" },
  "plink_1UhVYaJ2OEWJCjHVfBHfUK5c": { size: "L", variant: 9107, item: "ram-bra" },
  "plink_1UhVYbJ2OEWJCjHVw2y41HoY": { size: "XL", variant: 9108, item: "ram-bra" },
  "plink_1UhVYcJ2OEWJCjHVwSIqg0o4": { size: "2XL", variant: 9109, item: "ram-bra" },
};

const ITEMS = {
  "ram-bra": {
    name: "HAWS The Ram Sports Bra",
    retail: "58.00",
    options: [{ name: "stitch_color", value: "black" }],
    placements: [
      { placement: "front", technique: "cut-sew", file: "ram-bra-front.png" },
      { placement: "back", technique: "cut-sew", file: "ram-bra-back.png" },
      { placement: "label_inside", technique: "cut-sew", file: "haws-label.png" },
    ],
  },
};

async function verifyStripe(payload, header, secret) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  const t = parts.t;
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 600) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${t}.${payload}`));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return sigs.some((s) => s.length === hex.length && [...s].every((c, i) => c === hex[i]));
}

async function printful(env, method, path, body) {
  const res = await fetch("https://api.printful.com" + path, {
    method,
    headers: {
      Authorization: `Bearer ${env.PRINTFUL_TOKEN}`,
      "X-PF-Store-Id": String(env.PRINTFUL_STORE_ID),
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  return { ok: res.ok, status: res.status, data };
}

async function handleSession(session, env) {
  const product = PRODUCTS[session.payment_link];
  if (!product) return { skipped: "not a HAWS payment link" };
  const item = ITEMS[product.item];
  const ship = (session.collected_information && session.collected_information.shipping_details) || session.shipping_details;
  if (!ship || !ship.address) throw new Error("no shipping address on session " + session.id);
  const cust = session.customer_details || {};
  const a = ship.address;
  const externalId = (session.payment_intent || session.id).slice(-32);
  const order = {
    external_id: externalId,
    shipping: "STANDARD",
    recipient: {
      name: ship.name || cust.name,
      address1: a.line1,
      address2: a.line2 || undefined,
      city: a.city,
      state_code: a.state,
      country_code: a.country,
      zip: a.postal_code,
      email: cust.email,
      phone: cust.phone || undefined,
    },
    order_items: [
      {
        source: "catalog",
        catalog_variant_id: product.variant,
        quantity: 1,
        name: `${item.name} (${product.size})`,
        retail_price: item.retail,
        product_options: item.options,
        placements: item.placements.map((p) => ({
          placement: p.placement,
          technique: p.technique,
          layers: [{ type: "file", url: SITE + p.file }],
        })),
      },
    ],
    retail_costs: { currency: "USD", shipping: "0.00" },
  };
  const created = await printful(env, "POST", "/v2/orders", order);
  if (!created.ok) {
    const msg = JSON.stringify(created.data);
    if (created.status === 409 || /external_id|already exists/i.test(msg)) return { duplicate: externalId };
    throw new Error(`Printful order failed ${created.status}: ${msg}`);
  }
  const id = created.data.data.id;
  const paid = session.payment_status === "paid" && session.amount_total > 0;
  if (env.AUTO_CONFIRM === "true" && paid) {
    const conf = await printful(env, "POST", `/v2/orders/${id}/confirmation`);
    if (!conf.ok) throw new Error(`Printful confirm failed ${conf.status}: ${JSON.stringify(conf.data)}`);
    return { printful_order: id, confirmed: true };
  }
  return { printful_order: id, confirmed: false, reason: paid ? "AUTO_CONFIRM off" : "test or unpaid session left as draft" };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET") return new Response("HAWS order bridge is running.", { status: 200 });
    if (request.method !== "POST" || url.pathname !== "/stripe") return new Response("Not found", { status: 404 });
    const payload = await request.text();
    const okSig = await verifyStripe(payload, request.headers.get("stripe-signature"), env.STRIPE_WEBHOOK_SECRET);
    if (!okSig) return new Response("bad signature", { status: 400 });
    const event = JSON.parse(payload);
    if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
      return new Response("ignored", { status: 200 });
    }
    const session = event.data.object;
    if (event.type === "checkout.session.completed" && session.payment_status === "unpaid") {
      return new Response("awaiting async payment", { status: 200 });
    }
    try {
      const result = await handleSession(session, env);
      console.log(JSON.stringify({ session: session.id, result }));
      return new Response(JSON.stringify(result), { status: 200, headers: { "Content-Type": "application/json" } });
    } catch (err) {
      console.log("ERROR", session.id, err.message);
      return new Response(err.message, { status: 500 });
    }
  },
};
