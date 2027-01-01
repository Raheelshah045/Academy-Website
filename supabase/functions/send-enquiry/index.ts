import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const allowedOrigins = [
  "https://www.almaasonlinequranacademy.online",
  "https://almaasonlinequranacademy.online",
];

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (allowedOrigins.includes(origin)) return true;
  return /^https:\/\/academy-website-[a-z0-9-]+-raheel-jamals-projects\.vercel\.app$/i.test(origin);
}

function json(body: Record<string, unknown>, status = 200, origin = "") {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Vary": "Origin",
    },
  });
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (!isAllowedOrigin(origin)) return json({ error: "Origin not allowed." }, 403);

  if (req.method === "OPTIONS") return new Response("ok", {
    headers: {
      "Access-Control-Allow-Origin": origin!,
      "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Vary": "Origin",
    },
  });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405, origin!);

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400, origin!);
  }

  // No CAPTCHA: a quiet honeypot field filters basic automated form fills.
  if (clean(payload._honey, 200)) return json({ success: true }, 200, origin!);

  const firstName = clean(payload.firstName, 80);
  const lastName = clean(payload.lastName, 80);
  const email = clean(payload.email, 254);
  const phone = clean(payload.phone, 40);
  const course = clean(payload.course, 120);
  const message = clean(payload.message, 2000);

  if (!firstName || !lastName || !phone || !course ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please complete the required fields with a valid email address." }, 400, origin!);
  }
  if (message.length > 2000) return json({ error: "Message is too long." }, 400, origin!);

  const apiKey = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("MAIL_FROM");
  if (!apiKey || !from) {
    return json({ error: "Email delivery is not configured yet. Please try again later." }, 503, origin!);
  }

  const safe = {
    firstName: escapeHtml(firstName),
    lastName: escapeHtml(lastName),
    email: escapeHtml(email),
    phone: escapeHtml(phone),
    course: escapeHtml(course),
    message: escapeHtml(message || "(No message provided)"),
  };
  const html = `
    <h2>New website enquiry — Almaas Online Quran Academy</h2>
    <p><strong>Name:</strong> ${safe.firstName} ${safe.lastName}</p>
    <p><strong>Email:</strong> ${safe.email}</p>
    <p><strong>Phone:</strong> ${safe.phone}</p>
    <p><strong>Interested course:</strong> ${safe.course}</p>
    <p><strong>Message:</strong><br>${safe.message.replace(/\n/g, "<br>")}</p>
  `;

  const mailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: ["almaasonlinequranacademy@gmail.com"],
      reply_to: email,
      subject: `Website enquiry: ${firstName} ${lastName}`,
      html,
    }),
  });

  if (!mailResponse.ok) {
    const details = await mailResponse.text();
    console.error("Resend delivery failed:", mailResponse.status, details);
    return json({ error: "We could not send your enquiry right now. Please try again shortly." }, 502, origin!);
  }

  return json({ success: true }, 200, origin!);
});
