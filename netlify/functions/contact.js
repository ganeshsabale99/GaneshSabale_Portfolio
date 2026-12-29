const nodemailer = require("nodemailer");
const contactSchema = require("../../src/contactSchema");

/*
 * Emails a message from the contact form to the owner of the site.
 *
 * Needs two settings, in .env on your computer and under
 * "Environment variables" on Netlify (see README.md):
 *   GMAIL_USER          the Gmail address that sends and receives the messages
 *   GMAIL_APP_PASSWORD  a Google "app password", not the normal password
 */
const reply = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
const oneLine = (text) => text.replace(/\s+/g, " ");

function parse(body) {
  try {
    return JSON.parse(body);
  } catch (error) {
    return null;
  }
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return reply(405, { error: "Use POST" });
  // other websites cannot send this type without permission from the browser
  const type = event.headers["content-type"] || "";
  if (!type.startsWith("application/json")) return reply(415, { error: "Use JSON" });

  const body = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : event.body;
  const data = parse(body);
  const result = contactSchema.safeParse(data);
  if (!result.success) return reply(400, { error: "Please check the form" });
  // only robots fill in the hidden field: say yes, send nothing
  if (data.website) return reply(200, { ok: true });
  const { email, message } = result.data;
  const name = oneLine(result.data.name);
  const phone = oneLine(result.data.phone || "");
  const subject = oneLine(result.data.subject || "");

  const user = process.env.GMAIL_USER;
  const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s/g, "");
  if (!user || !pass) {
    console.error("Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is not set");
    return reply(500, { error: "Not sent" });
  }

  try {
    const mail = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    });
    await mail.sendMail({
      from: { name: "Portfolio contact form", address: user },
      to: user,
      // pressing Reply in Gmail answers the visitor
      replyTo: { name, address: email },
      subject: `Portfolio: ${subject || `message from ${name}`}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Mobile: ${phone || "not given"}`,
        `Subject: ${subject || "not given"}`,
        "",
        message,
      ].join("\n"),
    });
    return reply(200, { ok: true });
  } catch (error) {
    console.error("Contact form: the email was not sent:", error.message);
    return reply(502, { error: "Not sent" });
  }
};
