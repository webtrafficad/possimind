/**
 * POSSIMIND API
 * Football-data.org v4 + Possi AI assistant
 */

const API_BASE = "https://api.football-data.org/v4";
const OPENAI_RESPONSES_URL = "https://api.openai.com/v1/responses";

const ALLOWED_COMPETITIONS = new Set([
  "WC", "CL", "BL1", "DED", "BSA", "PD",
  "FL1", "ELC", "PPL", "EC", "SA", "PL"
]);

const ALLOWED_ORIGINS = new Set([
  "https://possimind.eu",
  "https://www.possimind.eu",
  "https://possimind.kokoaleksiev.workers.dev",
  "https://feature-admin-premium-management-possimind.kokoaleksiev.workers.dev"
]);

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin":
      ALLOWED_ORIGINS.has(origin) ? origin : "https://possimind.eu",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(origin)
    }
  });
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;
}

async function fetchFootballData(path, token, cacheSeconds) {
  const cache = caches.default;
  const cacheKey = new Request("https://possimind-cache.invalid" + path);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const upstream = await fetch(API_BASE + path, {
    method: "GET",
    headers: {
      "X-Auth-Token": token,
      "Accept": "application/json"
    }
  });

  const body = await upstream.text();
  const response = new Response(body, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("Content-Type") || "application/json",
      "Cache-Control": `public, max-age=${cacheSeconds}`
    }
  });

  if (upstream.ok) await cache.put(cacheKey, response.clone());
  return response;
}

async function verifySupabaseUser(request, env) {
  const authorization = request.headers.get("Authorization") || "";
  if (!authorization.startsWith("Bearer ")) return null;

  if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
    throw new Error("Supabase authentication is not configured");
  }

  const response = await fetch(
    env.SUPABASE_URL.replace(/\/$/, "") + "/auth/v1/user",
    {
      method: "GET",
      headers: {
        "apikey": env.SUPABASE_ANON_KEY,
        "Authorization": authorization
      }
    }
  );

  if (!response.ok) return null;
  const user = await response.json();
  return user && user.id ? user : null;
}

function extractOutputText(data) {
  const pieces = [];
  for (const item of data.output || []) {
    if (item.type !== "message" || !Array.isArray(item.content)) continue;
    for (const part of item.content) {
      if (part.type === "output_text" && typeof part.text === "string") {
        pieces.push(part.text);
      }
    }
  }
  return pieces.join("\n").trim();
}

async function handlePossi(request, env, origin) {
  if (!env.OPENAI_API_KEY) {
    return json({ error: "Missing OPENAI_API_KEY" }, 503, origin);
  }

  let user;
  try {
    user = await verifySupabaseUser(request, env);
  } catch {
    return json({ error: "Supabase authentication is not configured" }, 503, origin);
  }

  if (!user) {
    return json({ error: "Please sign in to use Possi" }, 401, origin);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON request body" }, 400, origin);
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) return json({ error: "Message is required" }, 400, origin);
  if (message.length > 4000) return json({ error: "Message is too long" }, 413, origin);

  const incoming = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
  const history = incoming
    .filter(item => item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string")
    .map(item => ({ role: item.role, content: item.content.trim().slice(0, 4000) }))
    .filter(item => item.content);
  const input = history.length && history[history.length - 1].role === "user"
    && history[history.length - 1].content === message
      ? history
      : [...history, { role: "user", content: message }].slice(-20);

  const model = env.OPENAI_MODEL || "gpt-6.3-astra";

  try {
    const upstream = await fetch(OPENAI_RESPONSES_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        store: false,
        instructions:
          "You are Possi, the personal AI assistant inside POSSIMIND. " +
          "Reply in the user's language. Be practical and concise. " +
          "Never claim to have completed actions without confirmation from a connected tool. " +
          "Never request passwords or API keys. Ask confirmation before destructive, financial, booking, or message-sending actions.",
        input,
        max_output_tokens: 900
      })
    });

    const raw = await upstream.text();
    let data;

    try {
      data = JSON.parse(raw);
    } catch {
      data = { raw };
    }

    // Improved OpenAI error handling
    if (!upstream.ok) {
      console.error("OpenAI API error:", upstream.status, data);

      return json({
        error: data?.error?.message || "OpenAI request failed",
        status: upstream.status,
        code: data?.error?.code || null,
        type: data?.error?.type || null
      }, 502, origin);
    }

    const reply = extractOutputText(data);

    if (!reply) {
      return json({ error: "Empty response from Possi" }, 502, origin);
    }

    return json({ assistant: "Possi", reply, model }, 200, origin);

  } catch (error) {
    console.error("Possi fetch failed:", error);

    return json({
      error: "Possi service unavailable"
    }, 502, origin);
  }
}


// PayPal Live subscription integration. Secrets are configured in Cloudflare.
const PAYPAL_API = "https://api-m.paypal.com";
const PAYPAL_MONTHLY_PLAN_ID = "P-05793327PK555030DNM2SSWQ";
const PAYPAL_YEARLY_PLAN_ID = "P-24U537651V561490DNM2TDIQ";

async function getPayPalAccessToken(env) {
  if (!env.PAYPAL_CLIENT_ID || !env.PAYPAL_CLIENT_SECRET) {
    throw new Error("PayPal credentials are not configured");
  }
  const credentials = btoa(`${env.PAYPAL_CLIENT_ID}:${env.PAYPAL_CLIENT_SECRET}`);
  const response = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Accept": "application/json"
    },
    body: "grant_type=client_credentials"
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) {
    console.error("PayPal OAuth failed", response.status, data);
    throw new Error("Could not authenticate with PayPal");
  }
  return data.access_token;
}

async function supabaseAdminRequest(env, path, options = {}) {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase admin configuration is missing");
  }
  return fetch(`${env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/${path}`, {
    ...options,
    headers: {
      "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
      "Authorization": `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "resolution=merge-duplicates,return=minimal",
      ...(options.headers || {})
    }
  });
}


function base64UrlToBytes(value) {
  const normalized = String(value || "").replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

function bytesToBase64Url(value) {
  const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function concatBytes(...parts) {
  const length = parts.reduce((total, part) => total + part.length, 0);
  const result = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) {
    result.set(part, offset);
    offset += part.length;
  }
  return result;
}

async function hkdfBits(ikm, salt, info, length) {
  const key = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({
    name: "HKDF", hash: "SHA-256", salt, info
  }, key, length * 8));
}

async function createVapidAuthorization(endpoint, env) {
  const publicBytes = base64UrlToBytes(env.VAPID_PUBLIC_KEY);
  const privateBytes = base64UrlToBytes(env.VAPID_PRIVATE_KEY);
  if (publicBytes.length !== 65 || privateBytes.length !== 32 || publicBytes[0] !== 4) {
    throw new Error("VAPID keys must be an uncompressed P-256 public key and a 32-byte private key");
  }
  const publicKey = {
    kty: "EC", crv: "P-256",
    x: bytesToBase64Url(publicBytes.slice(1, 33)),
    y: bytesToBase64Url(publicBytes.slice(33, 65)),
    ext: true
  };
  const signingKey = await crypto.subtle.importKey("jwk", {
    ...publicKey, d: bytesToBase64Url(privateBytes), key_ops: ["sign"]
  }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const audience = new URL(endpoint).origin;
  const subject = String(env.VAPID_SUBJECT || "mailto:support@possimind.eu");
  if (!subject.startsWith("mailto:") && !subject.startsWith("https://")) {
    throw new Error("VAPID_SUBJECT must be a mailto: or https: contact URI");
  }
  const encoder = new TextEncoder();
  const header = bytesToBase64Url(encoder.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = bytesToBase64Url(encoder.encode(JSON.stringify({
    aud: audience, exp: Math.floor(Date.now() / 1000) + 12 * 60 * 60, sub: subject
  })));
  const signingInput = header + "." + claims;
  const signature = await crypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" }, signingKey, encoder.encode(signingInput)
  );
  return "vapid t=" + signingInput + "." + bytesToBase64Url(signature) + ", k=" + env.VAPID_PUBLIC_KEY;
}

async function encryptWebPushPayload(subscription, payload) {
  const encoder = new TextEncoder();
  const receiverPublicBytes = base64UrlToBytes(subscription.p256dh);
  const authSecret = base64UrlToBytes(subscription.auth);
  if (receiverPublicBytes.length !== 65 || authSecret.length !== 16) {
    throw new Error("Invalid Web Push subscription key material");
  }
  const receiverPublicKey = await crypto.subtle.importKey(
    "raw", receiverPublicBytes, { name: "ECDH", namedCurve: "P-256" }, false, []
  );
  const senderKeys = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]
  );
  const sharedSecret = new Uint8Array(await crypto.subtle.deriveBits(
    { name: "ECDH", public: receiverPublicKey }, senderKeys.privateKey, 256
  ));
  const senderPublicBytes = new Uint8Array(await crypto.subtle.exportKey("raw", senderKeys.publicKey));
  const keyInfo = concatBytes(encoder.encode("WebPush: info\0"), receiverPublicBytes, senderPublicBytes);
  const inputKeyMaterial = await hkdfBits(sharedSecret, authSecret, keyInfo, 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const contentKey = await hkdfBits(inputKeyMaterial, salt, encoder.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdfBits(inputKeyMaterial, salt, encoder.encode("Content-Encoding: nonce\0"), 12);
  const plaintext = concatBytes(encoder.encode(JSON.stringify(payload)), new Uint8Array([2]));
  const aesKey = await crypto.subtle.importKey("raw", contentKey, "AES-GCM", false, ["encrypt"]);
  const ciphertext = new Uint8Array(await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce, tagLength: 128 }, aesKey, plaintext
  ));
  const recordSize = new Uint8Array(4);
  new DataView(recordSize.buffer).setUint32(0, 4096, false);
  return concatBytes(salt, recordSize, new Uint8Array([senderPublicBytes.length]), senderPublicBytes, ciphertext);
}

async function sendWebPush(subscription, payload, env) {
  const body = await encryptWebPushPayload(subscription, payload);
  const authorization = await createVapidAuthorization(subscription.endpoint, env);
  return fetch(subscription.endpoint, {
    method: "POST",
    headers: {
      "Authorization": authorization,
      "Content-Type": "application/octet-stream",
      "Content-Encoding": "aes128gcm",
      "TTL": "86400",
      "Urgency": "normal"
    },
    body
  });
}

async function deliverPushNotifications(env, userIds, title, bodyText) {
  if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_KEY) {
    return { sent: 0, failed: 0, skipped: true };
  }
  const uniqueIds = [...new Set(userIds.filter(Boolean))];
  if (!uniqueIds.length) return { sent: 0, failed: 0, skipped: false };
  const base = env.SUPABASE_URL.replace(/\/$/, "");
  const headers = {
    "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
    "Authorization": "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY,
    "Content-Type": "application/json"
  };
  const params = new URLSearchParams({
    select: "id,user_id,endpoint,p256dh,auth",
    user_id: "in.(" + uniqueIds.join(",") + ")"
  });
  const response = await fetch(base + "/rest/v1/user_push_subscriptions?" + params, { headers });
  if (!response.ok) throw new Error("Could not load push subscriptions: " + response.status);
  const subscriptions = await response.json();
  let sent = 0;
  let failed = 0;
  const payload = { title, body: bodyText, url: "/" };
  for (let i = 0; i < subscriptions.length; i += 10) {
    const batch = subscriptions.slice(i, i + 10);
    const results = await Promise.all(batch.map(async subscription => {
      try {
        const pushResponse = await sendWebPush(subscription, payload, env);
        if (pushResponse.status === 404 || pushResponse.status === 410) {
          await fetch(base + "/rest/v1/user_push_subscriptions?id=eq." + encodeURIComponent(subscription.id), {
            method: "DELETE", headers
          });
          return "failed";
        }
        if (!pushResponse.ok) {
          console.error("Web Push delivery failed", pushResponse.status);
          return "failed";
        }
        return "sent";
      } catch (error) {
        console.error("Web Push delivery error", error);
        return "failed";
      }
    }));
    for (const result of results) {
      if (result === "sent") sent++;
      else failed++;
    }
  }
  return { sent, failed, skipped: false };
}



async function handlePushSubscribe(request, env, origin) {
  let user;
  try { user = await verifySupabaseUser(request, env); }
  catch { return json({ error: "Supabase authentication is not configured" }, 503, origin); }
  if (!user) return json({ error: "Authentication required" }, 401, origin);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400, origin); }
  const subscription = body && body.subscription;
  const endpoint = typeof subscription?.endpoint === "string" ? subscription.endpoint : "";
  const p256dh = typeof subscription?.keys?.p256dh === "string" ? subscription.keys.p256dh : "";
  const auth = typeof subscription?.keys?.auth === "string" ? subscription.keys.auth : "";
  if (!endpoint || endpoint.length > 4096 || !endpoint.startsWith("https://") ||
      !p256dh || !auth || p256dh.length > 512 || auth.length > 512) {
    return json({ error: "Invalid push subscription" }, 400, origin);
  }
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return json({ error: "Push subscription storage is not configured" }, 503, origin);
  }

  try {
    const base = env.SUPABASE_URL.replace(/\/$/, "");
    const response = await fetch(base + "/rest/v1/user_push_subscriptions?on_conflict=endpoint", {
      method: "POST",
      headers: {
        "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
        "Authorization": "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify({
        user_id: user.id,
        endpoint,
        subscription,
        p256dh,
        auth,
        updated_at: new Date().toISOString()
      })
    });
    if (!response.ok) {
      const responseText = await response.text();
      let upstreamError = {};
      try { upstreamError = JSON.parse(responseText); } catch {}
      const safeCode = typeof upstreamError.code === "string" ? upstreamError.code : "SUPABASE_WRITE_FAILED";
      const safeMessage = typeof upstreamError.message === "string"
        ? upstreamError.message.slice(0, 300)
        : "Supabase rejected the push subscription write.";
      console.error("Push subscription save failed", response.status, safeCode, safeMessage);
      return json({
        error: "Could not save push subscription",
        detail: safeMessage,
        code: safeCode
      }, 502, origin);
    }
    return json({ ok: true }, 200, origin);
  } catch (error) {
    console.error("Push subscription save error", error);
    return json({ error: "Could not save push subscription" }, 502, origin);
  }
}

async function requireAdmin(request, env, origin) {
  let user;
  try { user = await verifySupabaseUser(request, env); }
  catch { return { response: json({ error: "Supabase authentication is not configured" }, 503, origin) }; }
  if (!user) return { response: json({ error: "Authentication required" }, 401, origin) };
  try {
    const params = new URLSearchParams({ user_id: "eq." + user.id, role: "eq.admin", select: "user_id", limit: "1" });
    const check = await supabaseAdminRequest(env, "user_roles?" + params.toString(), { method: "GET" });
    if (!check.ok) throw new Error("Could not verify administrator role");
    const rows = await check.json();
    if (!Array.isArray(rows) || !rows.length) return { response: json({ error: "Administrator access required" }, 403, origin) };
    return { user };
  } catch (error) {
    console.error("Admin role verification failed", error);
    return { response: json({ error: "Administrator verification unavailable" }, 503, origin) };
  }
}

async function listAuthUsers(env, targetEmail = "") {
  const base = env.SUPABASE_URL.replace(/\/$/, "");
  for (let page = 1; page <= 100; page++) {
    const response = await fetch(`${base}/auth/v1/admin/users?page=${page}&per_page=1000`, {
      headers: { "apikey": env.SUPABASE_SERVICE_ROLE_KEY, "Authorization": "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY }
    });
    if (!response.ok) throw new Error("Could not retrieve user list");
    const data = await response.json();
    const batch = Array.isArray(data.users) ? data.users : [];
    if (!targetEmail) {
      if (batch.length < 1000) return page === 1 ? batch : null;
    } else {
      const match = batch.find(item => String(item.email || "").toLowerCase() === targetEmail);
      if (match) return match;
    }
    if (batch.length < 1000) return targetEmail ? null : undefined;
  }
  return targetEmail ? null : undefined;
}

async function handlePublicPremiumConfig(request, env, origin) {
  try {
    const response = await supabaseAdminRequest(env, "premium_category_config?select=category_key,category_name,free_features,premium_features,premium_enabled,sort_order&order=sort_order.asc", { method: "GET" });
    if (!response.ok) throw new Error("Could not load Premium configuration");
    return json({ categories: await response.json() }, 200, origin);
  } catch (error) {
    console.error("Public Premium config load failed", error);
    return json({ error: "Premium configuration unavailable" }, 502, origin);
  }
}

async function handlePremiumStatus(request, env, origin) {
  let user;
  try { user = await verifySupabaseUser(request, env); }
  catch { return json({ error: "Authentication service unavailable" }, 503, origin); }
  if (!user) return json({ error: "Authentication required" }, 401, origin);
  try {
    const params = new URLSearchParams({
      user_id: "eq." + user.id, active: "eq.true",
      expires_at: "gt." + new Date().toISOString(),
      select: "id,expires_at,note", order: "created_at.desc", limit: "1"
    });
    const response = await supabaseAdminRequest(env, "admin_premium_overrides?" + params.toString(), { method: "GET" });
    if (!response.ok) throw new Error("Could not check test Premium access");
    const rows = await response.json();
    const testAccess = Array.isArray(rows) && rows.length ? rows[0] : null;
    return json({ testPremium: Boolean(testAccess), testExpiresAt: testAccess?.expires_at || null }, 200, origin);
  } catch (error) {
    console.error("Premium status lookup failed", error);
    return json({ error: "Could not load Premium status" }, 502, origin);
  }
}

async function handleAdminOverview(request, env, origin) {
  const auth = await requireAdmin(request, env, origin);
  if (auth.response) return auth.response;
  try {
    const [configResponse, overrideResponse] = await Promise.all([
      supabaseAdminRequest(env, "premium_category_config?select=*&order=sort_order.asc", { method: "GET" }),
      supabaseAdminRequest(env, "admin_premium_overrides?select=id,user_id,active,expires_at,note,created_at&order=created_at.desc&limit=200", { method: "GET" })
    ]);
    if (!configResponse.ok || !overrideResponse.ok) throw new Error("Could not load Premium settings");
    const [categories, overrides] = await Promise.all([configResponse.json(), overrideResponse.json()]);
    const base = env.SUPABASE_URL.replace(/\/$/, "");
    const usersResponse = await fetch(base + "/auth/v1/admin/users?page=1&per_page=1000", {
      headers: { "apikey": env.SUPABASE_SERVICE_ROLE_KEY, "Authorization": "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY }
    });
    if (!usersResponse.ok) throw new Error("Could not retrieve users");
    const usersData = await usersResponse.json();
    const users = (usersData.users || []).map(u => ({
      id: u.id, email: u.email || "", created_at: u.created_at || null,
      last_sign_in_at: u.last_sign_in_at || null
    }));
    return json({ categories, overrides, users, adminUserId: auth.user.id }, 200, origin);
  } catch (error) {
    console.error("Admin overview failed", error);
    return json({ error: "Could not load admin data" }, 502, origin);
  }
}

async function handleAdminPremiumConfig(request, env, origin) {
  const auth = await requireAdmin(request, env, origin);
  if (auth.response) return auth.response;
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400, origin); }
  if (!Array.isArray(body.categories) || body.categories.length !== 8) return json({ error: "Exactly eight categories are required" }, 400, origin);
  const allowed = new Set(["travel","daily","ai","finance","weather","sport","life","charge"]);
  const seen = new Set();
  for (const item of body.categories) {
    if (!item || !allowed.has(item.category_key) || seen.has(item.category_key) ||
        typeof item.category_name !== "string" || item.category_name.length > 60 ||
        typeof item.free_features !== "string" || item.free_features.length > 1000 ||
        typeof item.premium_features !== "string" || item.premium_features.length > 1000 ||
        typeof item.premium_enabled !== "boolean") {
      return json({ error: "Invalid category configuration" }, 400, origin);
    }
    seen.add(item.category_key);
  }
  try {
    for (const item of body.categories) {
      const response = await supabaseAdminRequest(env, "premium_category_config?on_conflict=category_key", {
        method: "POST",
        headers: { "Prefer": "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({ ...item, updated_at: new Date().toISOString(), updated_by: auth.user.id })
      });
      if (!response.ok) throw new Error("Could not save category configuration");
    }
    return json({ saved: true }, 200, origin);
  } catch (error) {
    console.error("Premium config save failed", error);
    return json({ error: "Could not save Premium settings" }, 502, origin);
  }
}

async function handleAdminTestPremium(request, env, origin) {
  const auth = await requireAdmin(request, env, origin);
  if (auth.response) return auth.response;
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400, origin); }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const active = body.active === true;
  const days = Number(body.days || 30);
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 500) : "Admin test access";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !Number.isInteger(days) || days < 1 || days > 365) {
    return json({ error: "Enter a valid email and duration between 1 and 365 days" }, 400, origin);
  }
  try {
    const target = await listAuthUsers(env, email);
    if (!target?.id) return json({ error: "User email was not found" }, 404, origin);
    const params = new URLSearchParams({ user_id: "eq." + target.id, select: "id", limit: "1" });
    const existingResponse = await supabaseAdminRequest(env, "admin_premium_overrides?" + params.toString(), { method: "GET" });
    if (!existingResponse.ok) throw new Error("Could not load existing test access");
    const existing = await existingResponse.json();
    if (existing.length) {
      // Update every existing row for this user so a revoke cannot leave an older duplicate active.
      const update = await supabaseAdminRequest(env, "admin_premium_overrides?user_id=eq." + encodeURIComponent(target.id), {
        method: "PATCH",
        body: JSON.stringify({ active, expires_at: active ? new Date(Date.now() + days * 86400000).toISOString() : new Date().toISOString(), note, updated_at: new Date().toISOString() })
      });
      if (!update.ok) throw new Error("Could not update test access");
    } else {
      const insert = await supabaseAdminRequest(env, "admin_premium_overrides", {
        method: "POST",
        body: JSON.stringify({ user_id: target.id, active, expires_at: active ? new Date(Date.now() + days * 86400000).toISOString() : new Date().toISOString(), note, created_by: auth.user.id })
      });
      if (!insert.ok) throw new Error("Could not create test access");
    }
    return json({ saved: true, email, active, days }, 200, origin);
  } catch (error) {
    console.error("Test Premium update failed", error);
    return json({ error: "Could not update test Premium access" }, 502, origin);
  }
}

async function handleAdminNotifications(request, env, origin) {
  let user;
  try { user = await verifySupabaseUser(request, env); }
  catch { return json({ error: "Supabase authentication is not configured" }, 503, origin); }
  if (!user) return json({ error: "Authentication required" }, 401, origin);
  const adminAuth = await requireAdmin(request, env, origin);
  if (adminAuth.response) return adminAuth.response;
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400, origin); }
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const message = typeof body.body === "string" ? body.body.trim() : "";
  const recipientEmail = typeof body.recipientEmail === "string" ? body.recipientEmail.trim().toLowerCase() : "";
  const sendToAll = body.sendToAll === true;
  if (!title || title.length > 120 || !message || message.length > 4000) {
    return json({ error: "Title (1–120 characters) and message (1–4000 characters) are required" }, 400, origin);
  }
  if (!sendToAll && (!recipientEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail))) {
    return json({ error: "Enter a valid recipient email or choose all users" }, 400, origin);
  }
  let inserted = 0;
  try {
    if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
      return json({ error: "Supabase admin configuration is missing" }, 503, origin);
    }
    const base = env.SUPABASE_URL.replace(/\/$/, "");
    const headers = { "apikey": env.SUPABASE_SERVICE_ROLE_KEY, "Authorization": `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` };
    let users = [];
    if (sendToAll) {
      for (let page = 1; page <= 100; page++) {
        const response = await fetch(`${base}/auth/v1/admin/users?page=${page}&per_page=1000`, { headers });
        if (!response.ok) throw new Error("Could not retrieve user list");
        const data = await response.json();
        const batch = Array.isArray(data.users) ? data.users : [];
        users.push(...batch);
        if (batch.length < 1000) break;
      }
    } else {
      for (let page = 1; page <= 100; page++) {
        const response = await fetch(`${base}/auth/v1/admin/users?page=${page}&per_page=1000`, { headers });
        if (!response.ok) throw new Error("Could not retrieve user list");
        const data = await response.json();
        const batch = Array.isArray(data.users) ? data.users : [];
        const match = batch.find(item => String(item.email || "").toLowerCase() === recipientEmail);
        if (match) { users = [match]; break; }
        if (batch.length < 1000) break;
      }
    }
    if (!users.length) return json({ error: sendToAll ? "No users found" : "User email was not found" }, 404, origin);
    const rows = users.filter(item => item.id).map(item => ({ user_id: item.id, title, body: message }));
    for (let i = 0; i < rows.length; i += 500) {
      const response = await fetch(`${base}/rest/v1/user_notifications`, {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json", "Prefer": "return=minimal" },
        body: JSON.stringify(rows.slice(i, i + 500))
      });
      if (!response.ok) {
        console.error("Admin notification insert failed", response.status, await response.text());
        throw new Error("Could not save notifications");
      }
      inserted += rows.slice(i, i + 500).length;
    }
    let push = { sent: 0, failed: 0, skipped: true };
    try {
      push = await deliverPushNotifications(env, rows.map(row => row.user_id), title, message);
    } catch (pushError) {
      console.error("Push delivery could not be completed", pushError);
      push = { sent: 0, failed: rows.length, skipped: false };
    }
    return json({ sent: inserted, pushSent: push.sent, pushFailed: push.failed, pushSkipped: push.skipped }, 200, origin);
  } catch (error) {
    console.error("Admin notification error", error);
    return json({
      error: "Could not send notifications",
      sent: inserted,
      partial: inserted > 0
    }, 502, origin);
  }
}

async function handleCreatePayPalSubscription(request, env, origin) {
  let user;
  try { user = await verifySupabaseUser(request, env); }
  catch { return json({ error: "Supabase authentication is not configured" }, 503, origin); }
  if (!user) return json({ error: "Please sign in before subscribing" }, 401, origin);

  let body;
  try { body = await request.json(); }
  catch { return json({ error: "Invalid JSON request body" }, 400, origin); }
  const plan = body.plan === "monthly" ? "monthly" : body.plan === "yearly" ? "yearly" : null;
  if (!plan) return json({ error: "Choose monthly or yearly plan" }, 400, origin);
  const planId = plan === "monthly" ? PAYPAL_MONTHLY_PLAN_ID : PAYPAL_YEARLY_PLAN_ID;

  try {
    const accessToken = await getPayPalAccessToken(env);
    const response = await fetch(`${PAYPAL_API}/v1/billing/subscriptions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "Accept": "application/json",
        "PayPal-Request-Id": crypto.randomUUID()
      },
      body: JSON.stringify({
        plan_id: planId,
        custom_id: user.id,
        application_context: {
          brand_name: "POSSIMIND",
          locale: "en-GB",
          user_action: "SUBSCRIBE_NOW",
          shipping_preference: "NO_SHIPPING",
          return_url: "https://possimind.eu/?paypal=success",
          cancel_url: "https://possimind.eu/?paypal=cancel"
        }
      })
    });
    const subscription = await response.json().catch(() => ({}));
    if (!response.ok || !subscription.id) {
      console.error("PayPal create subscription failed", response.status, subscription);
      return json({ error: "PayPal could not create the subscription" }, 502, origin);
    }
    const approveUrl = (subscription.links || []).find(link => link.rel === "approve")?.href;
    if (!approveUrl || !approveUrl.startsWith("https://www.paypal.com/")) {
      console.error("PayPal approval URL missing or unexpected", subscription.id);
      return json({ error: "PayPal approval link was not returned" }, 502, origin);
    }

    const dbResponse = await supabaseAdminRequest(
      env,
      "subscriptions?on_conflict=paypal_subscription_id",
      {
        method: "POST",
        body: JSON.stringify({
          user_id: user.id,
          paypal_subscription_id: subscription.id,
          plan,
          status: "APPROVAL_PENDING",
          updated_at: new Date().toISOString()
        })
      }
    );
    if (!dbResponse.ok) {
      console.error("Could not save pending subscription", dbResponse.status, await dbResponse.text());
      return json({ error: "Could not save subscription record" }, 502, origin);
    }
    return json({ subscriptionId: subscription.id, approveUrl }, 200, origin);
  } catch (error) {
    console.error("PayPal subscription creation error", error);
    return json({ error: "PayPal subscription service unavailable" }, 502, origin);
  }
}

async function syncPayPalSubscription(subscriptionId, env) {
  const accessToken = await getPayPalAccessToken(env);
  const response = await fetch(`${PAYPAL_API}/v1/billing/subscriptions/${encodeURIComponent(subscriptionId)}`, {
    headers: { "Authorization": `Bearer ${accessToken}`, "Accept": "application/json" }
  });
  const details = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`PayPal subscription lookup failed: ${response.status}`);

  const userId = String(details.custom_id || "");
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuidPattern.test(userId)) throw new Error("Subscription has no valid POSSIMIND user ID");

  let plan;
  if (details.plan_id === PAYPAL_MONTHLY_PLAN_ID) plan = "monthly";
  else if (details.plan_id === PAYPAL_YEARLY_PLAN_ID) plan = "yearly";
  else throw new Error("Subscription plan ID is not recognised");

  const allowedStatuses = new Set(["APPROVAL_PENDING", "APPROVED", "ACTIVE", "SUSPENDED", "CANCELLED", "EXPIRED"]);
  const status = String(details.status || "").toUpperCase();
  if (!allowedStatuses.has(status)) throw new Error(`Unsupported PayPal subscription status: ${status}`);

  const record = {
    user_id: userId,
    paypal_subscription_id: subscriptionId,
    plan,
    status,
    payer_id: details.subscriber?.payer_id || null,
    current_period_start: details.start_time || null,
    current_period_end: details.billing_info?.next_billing_time || null,
    updated_at: new Date().toISOString()
  };
  const dbResponse = await supabaseAdminRequest(env, "subscriptions?on_conflict=paypal_subscription_id", {
    method: "POST",
    body: JSON.stringify(record)
  });
  if (!dbResponse.ok) throw new Error(`Supabase subscription sync failed: ${dbResponse.status} ${await dbResponse.text()}`);
}

async function handlePayPalWebhook(request, env, origin) {
  if (!env.PAYPAL_WEBHOOK_ID) {
    console.error("Missing PAYPAL_WEBHOOK_ID");
    return json({ error: "PayPal webhook is not configured yet" }, 503, origin);
  }
  let event;
  try { event = await request.json(); }
  catch { return json({ error: "Invalid webhook JSON" }, 400, origin); }

  try {
    const accessToken = await getPayPalAccessToken(env);
    const h = request.headers;
    const verification = {
      auth_algo: h.get("PAYPAL-AUTH-ALGO"),
      cert_url: h.get("PAYPAL-CERT-URL"),
      transmission_id: h.get("PAYPAL-TRANSMISSION-ID"),
      transmission_sig: h.get("PAYPAL-TRANSMISSION-SIG"),
      transmission_time: h.get("PAYPAL-TRANSMISSION-TIME"),
      webhook_id: env.PAYPAL_WEBHOOK_ID,
      webhook_event: event
    };
    if (Object.values(verification).some(value => !value)) {
      return json({ error: "PayPal webhook headers are incomplete" }, 400, origin);
    }
    const verifyResponse = await fetch(`${PAYPAL_API}/v1/notifications/verify-webhook-signature`, {
      method: "POST",
      headers: { "Authorization": `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify(verification)
    });
    const verifyData = await verifyResponse.json().catch(() => ({}));
    if (!verifyResponse.ok || verifyData.verification_status !== "SUCCESS") {
      console.error("PayPal webhook signature rejected", verifyResponse.status, verifyData);
      return json({ error: "Invalid PayPal webhook signature" }, 400, origin);
    }

    const eventType = String(event.event_type || "");
    const resource = event.resource || {};
    const subscriptionId = resource.id?.startsWith("I-")
      ? resource.id
      : resource.billing_agreement_id || resource.subscription_id;
    const supportedEvents = new Set([
      "BILLING.SUBSCRIPTION.CREATED",
      "BILLING.SUBSCRIPTION.ACTIVATED",
      "BILLING.SUBSCRIPTION.UPDATED",
      "BILLING.SUBSCRIPTION.CANCELLED",
      "BILLING.SUBSCRIPTION.SUSPENDED",
      "BILLING.SUBSCRIPTION.EXPIRED",
      "BILLING.SUBSCRIPTION.PAYMENT.FAILED",
      "PAYMENT.SALE.COMPLETED"
    ]);
    if (supportedEvents.has(eventType) && subscriptionId) {
      await syncPayPalSubscription(subscriptionId, env);
    }
    return json({ received: true }, 200, origin);
  } catch (error) {
    console.error("PayPal webhook processing failed", error);
    return json({ error: "Webhook processing failed" }, 500, origin);
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/paypal/webhook") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
      return handlePayPalWebhook(request, env, origin);
    }

    if (url.pathname === "/api/paypal/create-subscription") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      return handleCreatePayPalSubscription(request, env, origin);
    }

    if (url.pathname === "/api/push/subscribe") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      return handlePushSubscribe(request, env, origin);
    }

    if (url.pathname === "/api/premium/config") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      return handlePublicPremiumConfig(request, env, origin);
    }

    if (url.pathname === "/api/premium/status") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      return handlePremiumStatus(request, env, origin);
    }

    if (url.pathname === "/api/admin/overview") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      return handleAdminOverview(request, env, origin);
    }

    if (url.pathname === "/api/admin/premium-config") {
      if (request.method !== "PUT") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      return handleAdminPremiumConfig(request, env, origin);
    }

    if (url.pathname === "/api/admin/test-premium") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      return handleAdminTestPremium(request, env, origin);
    }

    if (url.pathname === "/api/admin/notifications") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      return handleAdminNotifications(request, env, origin);
    }

    if (url.pathname === "/api/assistant") {
      if (request.method !== "POST") {
        return json({ error: "Method not allowed" }, 405, origin);
      }

      if (origin && !ALLOWED_ORIGINS.has(origin)) {
        return json({ error: "Origin not allowed" }, 403, origin);
      }

      return handlePossi(request, env, origin);
    }

    if (url.pathname === "/api/push/public-key") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405, origin);
      if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
      if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_KEY) return json({ error: "Web Push is not configured" }, 503, origin);
      return json({ publicKey: env.VAPID_PUBLIC_KEY }, 200, origin);
    }

    if (request.method !== "GET") {
      return json({ error: "Method not allowed" }, 405, origin);
    }

    if (url.pathname === "/") {
      return json({
        service: "POSSIMIND API",
        status: "online",
        endpoints: [
          "/api/health",
          "/api/competitions",
          "/api/matches",
          "/api/standings",
          "POST /api/assistant",
          "POST /api/paypal/create-subscription",
          "POST /api/paypal/webhook",
          "GET /api/push/public-key"
        ]
      }, 200, origin);
    }

    if (url.pathname === "/api/health") {
      return json({
        service: "POSSIMIND API",
        status: "online"
      }, 200, origin);
    }

    const token = env.FOOTBALL_DATA_TOKEN;

    if (!token) {
      return json({
        error: "Missing FOOTBALL_DATA_TOKEN configuration"
      }, 500, origin);
    }

    let path;
    let cacheSeconds = 60;

    if (url.pathname === "/api/competitions") {
      path = "/competitions";
      cacheSeconds = 21600;

    } else if (url.pathname === "/api/matches") {
      const competition =
        (url.searchParams.get("competition") || "").toUpperCase();

      if (!ALLOWED_COMPETITIONS.has(competition)) {
        return json({
          error: "Unsupported competition code"
        }, 400, origin);
      }

      const params = new URLSearchParams();

      const dateFrom = url.searchParams.get("dateFrom");
      const dateTo = url.searchParams.get("dateTo");
      const status = url.searchParams.get("status");
      const matchday = url.searchParams.get("matchday");

      if (dateFrom && !validDate(dateFrom)) {
        return json({
          error: "dateFrom must use YYYY-MM-DD"
        }, 400, origin);
      }

      if (dateTo && !validDate(dateTo)) {
        return json({
          error: "dateTo must use YYYY-MM-DD"
        }, 400, origin);
      }

      if (dateFrom) params.set("dateFrom", dateFrom);
      if (dateTo) params.set("dateTo", dateTo);

      const allowedStatuses = [
        "SCHEDULED",
        "LIVE",
        "IN_PLAY",
        "PAUSED",
        "FINISHED",
        "POSTPONED",
        "CANCELLED"
      ];

      if (status && allowedStatuses.includes(status)) {
        params.set("status", status);
      }

      if (matchday && /^\d{1,2}$/.test(matchday)) {
        params.set("matchday", matchday);
      }

      path =
        `/competitions/${competition}/matches` +
        (params.size ? "?" + params.toString() : "");

      cacheSeconds = 60;

    } else if (url.pathname === "/api/standings") {
      const competition =
        (url.searchParams.get("competition") || "").toUpperCase();

      if (!ALLOWED_COMPETITIONS.has(competition)) {
        return json({
          error: "Unsupported competition code"
        }, 400, origin);
      }

      path = `/competitions/${competition}/standings`;
      cacheSeconds = 900;

    } else {
      return json({
        error: "Endpoint not found"
      }, 404, origin);
    }

    try {
      const upstream = await fetchFootballData(
        path,
        token,
        cacheSeconds
      );

      const body = await upstream.text();

      return new Response(body, {
        status: upstream.status,
        headers: {
          "Content-Type":
            upstream.headers.get("Content-Type") ||
            "application/json",
          "Cache-Control": `public, max-age=${cacheSeconds}`,
          ...cors
        }
      });

    } catch (error) {
      console.error("Football data error:", error);

      return json({
        error: "Football data service unavailable"
      }, 502, origin);
    }
  }
};