import { createHmac, timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

function env(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export async function GET(request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  if (
    mode === "subscribe" &&
    token &&
    token === process.env.WHATSAPP_VERIFY_TOKEN &&
    challenge
  ) {
    return new Response(challenge, { status: 200 });
  }

  if (!mode && !token && !challenge) {
    return Response.json({ ok: true, bot: "Digital David", endpoint: "WhatsApp webhook" });
  }

  return new Response("Webhook verification failed", { status: 403 });
}

function validMetaSignature(rawBody, signature, appSecret) {
  if (!signature || !signature.startsWith("sha256=")) return false;
  const received = Buffer.from(signature.slice(7), "hex");
  const expected = createHmac("sha256", appSecret).update(rawBody).digest();
  return received.length === expected.length && timingSafeEqual(received, expected);
}

function makeReply(message) {
  const text = (message || "").trim().toLowerCase();

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(text)) {
    return "Hello o! I'm Digital David, the automated assistant. How far? What would you like help with today?";
  }
  if (/(course|learn|training|class)/.test(text)) {
    return "No wahala. Which skill are you interested in learning? For example, web development, design, writing or digital marketing?";
  }
  if (/(price|cost|how much|payment|pay)/.test(text)) {
    return "I can help with pricing. Which course or digital product are you asking about? I'll share the details available to me.";
  }
  if (/(link|register|signup|sign up|enrol|enroll)/.test(text)) {
    return "I fit help with that. Which product are you interested in? I'll share its official details and link if it's available.";
  }
  if (/(human|person|agent|talk to someone)/.test(text)) {
    return "No problem. I'll flag this for a human team member to follow up.";
  }
  if (/(stop|unsubscribe|don't message|do not message)/.test(text)) {
    return "Understood. I'll stop automated follow-up messages to this number.";
  }

  return "I get you. Make I understand well: what exactly would you like help with? You can ask me about courses, digital skills or product details.";
}

async function sendWhatsAppText(to, body) {
  const version = env("WHATSAPP_GRAPH_VERSION");
  const phoneNumberId = env("WHATSAPP_PHONE_NUMBER_ID");
  const token = env("WHATSAPP_ACCESS_TOKEN");

  const response = await fetch(
    `https://graph.facebook.com/${version}/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { preview_url: false, body }
      })
    }
  );

  if (!response.ok) {
    const detail = await response.text();
    console.error("WhatsApp send failed:", response.status, detail);
    throw new Error("WhatsApp API rejected the message");
  }
}

export async function POST(request) {
  let rawBody;
  try {
    rawBody = await request.text();
    const signature = request.headers.get("x-hub-signature-256");
    if (!validMetaSignature(rawBody, signature, env("META_APP_SECRET"))) {
      return new Response("Invalid signature", { status: 401 });
    }

    const payload = JSON.parse(rawBody);
    const entries = payload.entry || [];

    for (const entry of entries) {
      for (const change of entry.changes || []) {
        if (change.field !== "messages") continue;
        const value = change.value || {};
        for (const message of value.messages || []) {
          if (message.type !== "text" || !message.from || !message.id) continue;
          const reply = makeReply(message.text?.body || "");
          await sendWhatsAppText(message.from, reply);
        }
      }
    }

    return new Response("EVENT_RECEIVED", { status: 200 });
  } catch (error) {
    console.error("Webhook error:", error);
    return new Response("Webhook processing error", { status: 500 });
  }
}
