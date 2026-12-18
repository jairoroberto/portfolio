import { NextResponse } from "next/server";
import { Resend } from "resend";
import * as z from "zod";

const FROM = process.env.CONTACT_FROM_EMAIL || "UXEngineer Form <contato@uxengineer.uk>";
const TO = process.env.CONTACT_TO_EMAIL || "jairo@uxengineer.uk";

const schema = z.object({
  name: z.string().min(3).max(100),
  email: z.string().email(),
  phone: z.string().min(10),
  message: z.string().min(10).max(500),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const { name, email, phone, message } = parsed.data;

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { data, error } = await resend.emails.send({
    from: FROM,
    to: [TO],
    replyTo: email,
    subject: `Contato pelo site uxengineer.uk — ${name}`,
    html: `
      <h2>Contato pelo site uxengineer.uk</h2>
      <p><strong>Nome:</strong> ${name}</p>
      <p><strong>E-mail:</strong> ${email}</p>
      <p><strong>Telefone:</strong> ${phone}</p>
      <p><strong>Mensagem:</strong></p>
      <p>${message.replace(/\n/g, "<br>")}</p>
    `,
    text: [
      "Contato pelo site uxengineer.uk",
      "",
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Telefone: ${phone}`,
      "",
      "Mensagem:",
      message,
    ].join("\n"),
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 502 });
  }

  return NextResponse.json({ id: data?.id });
}
