import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

async function main() {
  const result = await resend.emails.send({
    from: "CampusMatch <onboarding@resend.dev>",
    to: "skannan0911@gmail.com",
    subject: "Test Email from Resend",
    html: "<p>If you see this, Resend works 🎉</p>",
  });

  console.log(result);
}

main().catch(console.error);
