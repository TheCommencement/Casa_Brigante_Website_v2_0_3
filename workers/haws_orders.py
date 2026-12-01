"""HAWS order bridge: paid Stripe checkouts -> Printful orders.

Runs on a schedule in GitHub Actions (.github/workflows/haws-orders.yml).
Secrets: STRIPE_KEY (restricted key, Checkout Sessions: Read), PRINTFUL_TOKEN.
Env: PRINTFUL_STORE_ID, AUTO_CONFIRM ("true" sends paid orders straight to production).

Idempotent: every Stripe session becomes one Printful order whose external_id is
derived from the session id, so a session that already has an order is skipped.
Logs never print names, emails, or addresses (this repository is public).
"""
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

SITE = "https://thecasabrigante.com/assets/printful/"
LOOKBACK_DAYS = 7

# One Stripe payment link per size -> Printful catalog variant and item.
PRODUCTS = {
    "plink_1UhVYYJ2OEWJCjHV94IxrQBQ": {"size": "XS", "variant": 9104, "item": "ram-bra"},
    "plink_1UhVYZJ2OEWJCjHVdqpFmuqo": {"size": "S", "variant": 9105, "item": "ram-bra"},
    "plink_1UhVYZJ2OEWJCjHVJwMLzbI8": {"size": "M", "variant": 9106, "item": "ram-bra"},
    "plink_1UhVYaJ2OEWJCjHVfBHfUK5c": {"size": "L", "variant": 9107, "item": "ram-bra"},
    "plink_1UhVYbJ2OEWJCjHVw2y41HoY": {"size": "XL", "variant": 9108, "item": "ram-bra"},
    "plink_1UhVYcJ2OEWJCjHVwSIqg0o4": {"size": "2XL", "variant": 9109, "item": "ram-bra"},
}

ITEMS = {
    "ram-bra": {
        "name": "HAWS The Ram Sports Bra",
        "retail": "58.00",
        "options": [{"name": "stitch_color", "value": "black"}],
        "placements": [
            ("front", "cut-sew", "ram-bra-front.png"),
            ("back", "cut-sew", "ram-bra-back.png"),
            ("label_inside", "cut-sew", "haws-label.png"),
        ],
    },
}


def http(method, url, headers, body=None):
    data = None
    if body is not None:
        data = json.dumps(body).encode()
        headers = {**headers, "Content-Type": "application/json"}
    req = urllib.request.Request(url, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            return e.code, json.loads(raw)
        except Exception:
            return e.code, {"raw": raw.decode(errors="replace")[:500]}


def stripe_sessions(key):
    since = int(time.time()) - LOOKBACK_DAYS * 86400
    params = {"status": "complete", "created[gte]": since, "limit": 100}
    h = {"Authorization": f"Bearer {key}"}
    out, after = [], None
    while True:
        p = dict(params)
        if after:
            p["starting_after"] = after
        code, data = http("GET", "https://api.stripe.com/v1/checkout/sessions?" + urllib.parse.urlencode(p), h)
        if code != 200:
            raise SystemExit(f"Stripe list failed: {code} {data.get('error', {}).get('message')}")
        out += data["data"]
        if not data.get("has_more"):
            return out
        after = data["data"][-1]["id"]


def pf(method, path, body=None):
    h = {
        "Authorization": f"Bearer {os.environ['PRINTFUL_TOKEN']}",
        "X-PF-Store-Id": os.environ["PRINTFUL_STORE_ID"],
    }
    return http(method, "https://api.printful.com" + path, h, body)


def external_id(session_id):
    return "haws-" + hashlib.sha1(session_id.encode()).hexdigest()[:27]


def build_order(session, product, ext):
    item = ITEMS[product["item"]]
    ship = (session.get("collected_information") or {}).get("shipping_details") or session.get("shipping_details")
    if not ship or not ship.get("address"):
        raise ValueError("no shipping address")
    cust = session.get("customer_details") or {}
    a = ship["address"]
    recipient = {
        "name": ship.get("name") or cust.get("name"),
        "address1": a.get("line1"),
        "address2": a.get("line2"),
        "city": a.get("city"),
        "state_code": a.get("state"),
        "country_code": a.get("country"),
        "zip": a.get("postal_code"),
        "email": cust.get("email"),
        "phone": cust.get("phone"),
    }
    recipient = {k: v for k, v in recipient.items() if v}
    return {
        "external_id": ext,
        "shipping": "STANDARD",
        "recipient": recipient,
        "order_items": [{
            "source": "catalog",
            "catalog_variant_id": product["variant"],
            "quantity": 1,
            "name": f"{item['name']} ({product['size']})",
            "retail_price": item["retail"],
            "product_options": item["options"],
            "placements": [
                {"placement": pl, "technique": t, "layers": [{"type": "file", "url": SITE + f}]}
                for pl, t, f in item["placements"]
            ],
        }],
        "retail_costs": {"currency": "USD", "shipping": "0.00"},
    }


def main():
    if not os.environ.get("STRIPE_KEY") or not os.environ.get("PRINTFUL_TOKEN"):
        print("STRIPE_KEY or PRINTFUL_TOKEN secret not set yet; nothing to do.")
        return
    auto = os.environ.get("AUTO_CONFIRM", "false") == "true"
    sessions = stripe_sessions(os.environ["STRIPE_KEY"])
    ours = [s for s in sessions if s.get("payment_link") in PRODUCTS
            and s.get("payment_status") in ("paid", "no_payment_required")]
    print(f"{len(sessions)} completed sessions in the last {LOOKBACK_DAYS} days, {len(ours)} for HAWS.")
    failures = 0
    for s in ours:
        product = PRODUCTS[s["payment_link"]]
        ext = external_id(s["id"])
        code, _ = pf("GET", f"/v2/orders/@{ext}")
        if code == 200:
            continue
        try:
            order = build_order(s, product, ext)
        except ValueError as e:
            print(f"{ext}: skipped, {e}")
            failures += 1
            continue
        code, data = pf("POST", "/v2/orders", order)
        if code not in (200, 201):
            print(f"{ext}: Printful create failed {code}: {json.dumps(data)[:400]}")
            failures += 1
            continue
        oid = data["data"]["id"]
        paid = s.get("payment_status") == "paid" and (s.get("amount_total") or 0) > 0
        if auto and paid:
            code, data = pf("POST", f"/v2/orders/{oid}/confirmation")
            if code not in (200, 201):
                print(f"{ext}: Printful order {oid} created but confirm failed {code}: {json.dumps(data)[:400]}")
                failures += 1
                continue
            print(f"{ext}: size {product['size']} -> Printful order {oid} confirmed for production.")
        else:
            why = "test or unpaid session" if not paid else "AUTO_CONFIRM is off"
            print(f"{ext}: size {product['size']} -> Printful draft {oid} ({why}).")
    if failures:
        sys.exit(1)


if __name__ == "__main__":
    main()
