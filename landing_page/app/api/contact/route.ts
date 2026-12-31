import { NextResponse } from "next/server";
import { z } from "zod";
import { PROFILE } from "@/data/portfolio";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  message: z
    .string()
    .trim()
    .min(5, "Please write a short message (at least 5 characters).")
    .max(3000),
  company: z.string().optional(), // Honeypot field
});

async function storeInUpstash(payload: {
  name: string;
  email: string;
  message: string;
  timestamp: string;
}) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return false;

  const base = url.replace(/\/$/, "");
  const id = `contact:${Date.now()}`;

  try {
    await fetch(base, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "HSET",
        id,
        "name",
        payload.name,
        "email",
        payload.email,
        "message",
        payload.message,
        "timestamp",
        payload.timestamp,
      ]),
    });

    await fetch(base, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["LPUSH", "portfolio:contacts", id]),
    });
    return true;
  } catch {
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function resolveEmailBgUrl(): string | null {
  const raw =
    process.env.CONTACT_EMAIL_BG_URL?.trim() ||
    process.env.RESEND_BG_IMAGE_URL?.trim();
  if (!raw || !/^https:\/\//i.test(raw)) return null;

  // If a raw Cloudinary upload URL is provided, blend it into #0f0f12 at subtle
  // opacity at high resolution and pad dark canvas on the left so it stays sharp
  // and shifted right without upscaling blur on tall messages.
  if (
    raw.includes("res.cloudinary.com/") &&
    raw.includes("/image/upload/") &&
    !raw.includes("/image/upload/w_1000")
  ) {
    return raw.replace(
      "/image/upload/",
      "/image/upload/w_1000,c_limit,b_rgb:0f0f12,o_16,e_saturation:-20/c_pad,w_1280,g_east,b_rgb:0f0f12,f_jpg,q_95/"
    );
  }

  return raw;
}

function extractSenderLocation(headers: Headers): string | null {
  const rawCity = headers.get("x-vercel-ip-city");
  const rawCountry = headers.get("x-vercel-ip-country");
  const city = rawCity ? decodeURIComponent(rawCity).trim() : "";
  const country = rawCountry ? rawCountry.trim() : "";
  if (city && country) return `${city}, ${country}`;
  if (city || country) return city || country;
  return null;
}

function formatIstTimestamp(iso: string): string {
  try {
    return `${new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso))} IST`;
  } catch {
    return iso;
  }
}

function buildEmailHtml(payload: {
  name: string;
  email: string;
  message: string;
  location?: string | null;
}): string {
  const safeName = escapeHtml(payload.name);
  const firstName = escapeHtml(payload.name.split(/\s+/)[0] || payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");
  const safeLocation = payload.location ? escapeHtml(payload.location) : null;
  const replyHref = `mailto:${encodeURIComponent(payload.email)}?subject=${encodeURIComponent(`Re: Portfolio inquiry from ${payload.name}`)}`;

  const bgUrl = resolveEmailBgUrl();
  const safeBgUrl = bgUrl ? escapeHtml(bgUrl) : null;
  const bgAttr = safeBgUrl ? ` background="${safeBgUrl}"` : "";
  const bgStyle = safeBgUrl
    ? `background-color:#0f0f12;background-image:url('${safeBgUrl}');background-position:right top;background-repeat:no-repeat;background-size:640px auto;`
    : "background-color:#0f0f12;";

  const locationCell = safeLocation
    ? `<td align="right" style="font-size:11.5px;color:#acacb6;white-space:nowrap;">${safeLocation}</td>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="dark" />
    <meta name="supported-color-schemes" content="dark" />
    <title>Portfolio: ${safeName} reached out</title>
  </head>
  <body style="margin:0;padding:0;background-color:transparent;color:#e4e4e7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:transparent;width:100%;padding:12px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;width:100%;border:1px solid #24242d;background-color:#0f0f12;">
            <tr>
              <td${bgAttr} style="${bgStyle}padding:0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                  <!-- Main Content -->
                  <tr>
                    <td style="padding:26px 24px 24px;">
                      <h1 style="margin:0 0 6px;font-size:21px;line-height:1.3;font-weight:600;color:#fafafa;letter-spacing:-0.02em;">
                        New Message from <span style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;color:#A7C7E7;">${safeName}</span>
                      </h1>

                      <p style="margin:0;font-size:13px;line-height:1.5;color:#acacb6;">
                        <a href="mailto:${safeEmail}" style="color:#A7C7E7;text-decoration:none;">${safeEmail}</a>
                      </p>

                      <!-- Rail Divider -->
                      <div style="margin:18px 0;border-top:1px solid #24242d;"></div>

                      <!-- Editorial Message Body (no box) -->
                      <div style="margin:0 0 24px;font-size:14.5px;line-height:1.72;color:#f4f4f5;">
                        ${safeMessage}
                      </div>

                      <!-- Reply CTA -->
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td style="border-radius:8px;background-color:#A7C7E7;">
                            <a href="${replyHref}" style="display:inline-block;padding:8px 15px;font-size:13px;font-weight:600;color:#0f0f12;text-decoration:none;">
                              Reply to ${firstName}
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Bottom Rail Footer -->
                  <tr>
                    <td style="padding:12px 24px;border-top:1px solid #24242d;background-color:rgba(15,15,18,0.65);">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                        <tr>
                          <td style="font-size:11.5px;color:#7c7c88;">
                            Sent by <span style="color:#acacb6;">${safeName}</span>
                          </td>
                          ${locationCell}
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendViaResend(payload: {
  name: string;
  email: string;
  message: string;
  timestamp: string;
  location?: string | null;
}): Promise<{ configured: boolean; ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { configured: false, ok: false };

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";
  const to = process.env.RESEND_TO_EMAIL?.trim() || PROFILE.email;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: `Portfolio: ${payload.name} reached out`,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\nTime: ${formatIstTimestamp(payload.timestamp)}\n\nMessage:\n${payload.message}`,
      html: buildEmailHtml(payload),
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("[contact/resend] failed:", res.status, detail);
    return {
      configured: true,
      ok: false,
      error: detail || `Resend returned ${res.status}`,
    };
  }

  return { configured: true, ok: true };
}

async function sendViaWeb3Forms(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<boolean> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return false;

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Portfolio: ${payload.name} reached out`,
      from_name: payload.name,
      name: payload.name,
      email: payload.email,
      message: payload.message,
    }),
  });

  return res.ok;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Invalid input.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    // Silently succeed if honeypot was filled by a bot
    if (parsed.data.company && parsed.data.company.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const entry = {
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
      timestamp: new Date().toISOString(),
      location: extractSenderLocation(req.headers),
    };

    const [stored, resendResult, sentWeb3Forms] = await Promise.all([
      storeInUpstash(entry),
      sendViaResend(entry).catch((err: unknown) => ({
        configured: Boolean(process.env.RESEND_API_KEY?.trim()),
        ok: false,
        error: err instanceof Error ? err.message : "Resend request failed",
      })),
      sendViaWeb3Forms(entry).catch(() => false),
    ]);

    const emailed = resendResult.ok || sentWeb3Forms;

    if (!emailed && resendResult.configured && !stored) {
      return NextResponse.json(
        {
          error: `Email delivery failed. Please email me directly at ${PROFILE.email}.`,
        },
        { status: 502 }
      );
    }

    if (!emailed && !stored) {
      return NextResponse.json(
        {
          error:
            "Mailer is not configured yet. Please email me directly at " +
            PROFILE.email,
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      emailed,
      stored,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to send message right now." },
      { status: 500 }
    );
  }
}
