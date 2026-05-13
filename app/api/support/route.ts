import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = "Global Power Tools <noreply@globalpowerindia.in>";
const TO_BUSINESS = ["admin@niesglobal.in", "new_india_eng@yahoo.com", "nasvan@mantraitsolutions.in"];

export async function POST(req: Request) {
  const body = await req.json();
  const { fullName, phone, email, concernType, message } = body;

  if (!fullName || !phone) {
    return NextResponse.json({ error: "Full name and phone are required." }, { status: 400 });
  }

  // ── 1. Notify the business ──────────────────────────────────────────────────
  const notifyHtml = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1d1d1d">
      <div style="background:#004f79;padding:24px 32px">
        <h1 style="color:#fff;font-size:22px;margin:0">New Support Request</h1>
        <p style="color:#d8ebf4;font-size:13px;margin:6px 0 0">Submitted via globalpowertools.in</p>
      </div>
      <div style="padding:32px;background:#f9f9f9">
        <table style="width:100%;border-collapse:collapse">
          ${row("Full Name", fullName)}
          ${row("Phone Number", phone)}
          ${row("Email Address", email)}
          ${row("Concern Type", concernType)}
          ${message ? row("Message", message.replace(/\n/g, "<br/>")) : ""}
        </table>
      </div>
      <div style="padding:16px 32px;background:#004f79;text-align:center">
        <p style="color:#d8ebf4;font-size:12px;margin:0">Global Power Tools · Ernakulam, Kerala</p>
      </div>
    </div>
  `;

  // ── 2. Acknowledge the submitter (only if email provided) ───────────────────
  const ackHtml = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1d1d1d">
      <div style="background:#004f79;padding:24px 32px">
        <img src="https://globalpowertools.in/globallogo.png" alt="Global Power Tools" style="height:56px;object-fit:contain;margin-bottom:12px" />
        <h1 style="color:#fff;font-size:22px;margin:0">Thank You, ${fullName}!</h1>
        <p style="color:#d8ebf4;font-size:13px;margin:6px 0 0">We have received your support request.</p>
      </div>
      <div style="padding:32px;background:#ffffff">
        <p style="font-size:15px;line-height:1.6;color:#2f2f2f">
          Thank you for reaching out to <strong>Global Power Tools</strong>.
          We have received your support request${concernType ? ` regarding <strong>${concernType}</strong>` : ""} and our team will review it promptly.
        </p>
        <p style="font-size:15px;line-height:1.6;color:#2f2f2f;margin-top:16px">
          We will get back to you as soon as possible. For urgent matters, please contact us directly:
        </p>
        <div style="margin:24px 0;padding:20px 24px;background:#f5f5f5;border-left:4px solid #d83a29;border-radius:4px">
          <p style="margin:0 0 6px;font-size:14px;color:#747474">Phone / WhatsApp</p>
          <p style="margin:0;font-size:16px;font-weight:600;color:#004f79">+91 79428 02558</p>
          <p style="margin:12px 0 6px;font-size:14px;color:#747474">Email</p>
          <p style="margin:0;font-size:16px;font-weight:600;color:#004f79">hello@globalpowertools.in</p>
        </div>
        <p style="font-size:14px;color:#747474;margin-top:24px">Warm regards,<br/><strong style="color:#004f79">Support Team · Global Power Tools</strong></p>
      </div>
      <div style="padding:16px 32px;background:#004f79;text-align:center">
        <p style="color:#d8ebf4;font-size:12px;margin:0">© 2026 Global Power Tools · Ernakulam, Kerala</p>
      </div>
    </div>
  `;

  const sends = [
    resend.emails.send({
      from: FROM,
      to: TO_BUSINESS,
      replyTo: email || undefined,
      subject: `Support Request — ${concernType || "General"} from ${fullName}`,
      html: notifyHtml,
    }),
  ];

  if (email) {
    sends.push(
      resend.emails.send({
        from: FROM,
        to: [email],
        subject: "We received your support request — Global Power Tools",
        html: ackHtml,
      })
    );
  }

  const results = await Promise.all(sends);
  const failed = results.find((r) => r.error);
  if (failed) {
    console.error("[support] Resend error:", JSON.stringify(failed.error));
    return NextResponse.json({ error: "Failed to send email.", detail: failed.error }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

function row(label: string, value?: string) {
  if (!value) return "";
  return `
    <tr style="border-top:1px solid #e5e5e5">
      <td style="padding:10px 0;font-size:13px;color:#747474;width:40%;vertical-align:top">${label}</td>
      <td style="padding:10px 0;font-size:14px;font-weight:600">${value}</td>
    </tr>`;
}
