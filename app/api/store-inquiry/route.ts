import { Resend } from "resend";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const fields = ["name", "email", "phone", "message"] as const;
  if (fields.some(key => typeof body[key] !== "string")) {
    return Response.json({ error: "Please complete all fields." }, { status: 400 });
  }
  const [name, email, phone, message] = fields.map(key => (body[key] as string).trim());
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !/^[+\d\s().-]{7,25}$/.test(phone) || !message || message.length > 3000) {
    return Response.json({ error: "Please enter a valid name, email, phone number and message." }, { status: 400 });
  }
  if (body.website) return Response.json({ error: "Unable to submit this enquiry." }, { status: 400 });
  if (!process.env.RESEND_API_KEY) {
    return Response.json({ error: "Email is temporarily unavailable. Please call or message us on WhatsApp." }, { status: 503 });
  }
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Global Power India <noreply@globalpowerindia.in>",
      to: ["admin@niesglobal.in", "new_india_eng@yahoo.com"],
      replyTo: email,
      subject: "New enquiry — New India Engineering Stores",
      text: `Enquiry from the Visit Store page\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
    });
    if (error) throw new Error("Email delivery failed");
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "We could not send your enquiry. Please try again or contact us on WhatsApp." }, { status: 502 });
  }
}
