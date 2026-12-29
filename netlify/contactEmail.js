/*
 * The look of the email that arrives when someone uses the contact form.
 * Mail apps only understand old HTML, so it is built with tables and inline
 * styles. Everything the visitor typed goes through escape().
 */
const SITE = "https://ganesh-sabale-portfolio.netlify.app/";
const FONT = "font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";

const escape = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const row = (label, value) => `
          <tr>
            <td width="90" valign="top" style="${FONT}padding:12px 0;border-bottom:1px solid #e3e9f5;font-size:14px;color:#5b6785;">${label}</td>
            <td valign="top" style="${FONT}padding:12px 0;border-bottom:1px solid #e3e9f5;font-size:15px;font-weight:600;color:#0a1a44;word-break:break-word;">${value}</td>
          </tr>`;

const link = (href, text) =>
  `<a href="${escape(href)}" style="color:#0b5cff;text-decoration:none;">${escape(text)}</a>`;

const button = (href, text, style) =>
  `<a href="${escape(href)}" style="${FONT}display:inline-block;margin:0 8px 10px 0;padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;text-decoration:none;${style}">${escape(text)}</a>`;

module.exports = ({ name, email, phone, subject, message }) => {
  const call = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const replyTo = `mailto:${encodeURIComponent(email).replace("%40", "@")}?subject=${encodeURIComponent(
    `Re: ${subject || "Your message"}`
  )}`;

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Mobile: ${phone || "not given"}`,
    `Subject: ${subject || "not given"}`,
    "",
    message,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>New message from your portfolio</title>
</head>
<body style="margin:0;padding:0;background-color:#eef2fa;">
  <div style="display:none;max-height:0;overflow:hidden;">${escape(message.slice(0, 120))}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef2fa">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
          <tr>
            <td bgcolor="#061138" style="padding:24px 28px;border-radius:16px 16px 0 0;border-bottom:4px solid #1f8fff;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="48" height="48" align="center" bgcolor="#1477ff" style="${FONT}border-radius:12px;font-size:18px;font-weight:700;color:#ffffff;">GS</td>
                  <td style="${FONT}padding-left:14px;">
                    <div style="font-size:20px;font-weight:700;line-height:26px;color:#ffffff;">New message</div>
                    <div style="font-size:14px;line-height:20px;color:#b9c8ee;">from your portfolio website</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td bgcolor="#ffffff" style="padding:16px 28px 18px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${row("Name", escape(name))}${row("Email", link(`mailto:${email}`, email))}${row("Mobile", phone ? link(call, phone) : "Not given")}${row("Subject", escape(subject || "Not given"))}
              </table>
              <div style="${FONT}padding:20px 0 8px;font-size:14px;color:#5b6785;">Message</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td bgcolor="#f4f7fd" style="${FONT}padding:16px 18px;border-left:4px solid #1f8fff;border-radius:8px;font-size:16px;line-height:25px;color:#0a1a44;word-break:break-word;">${escape(message).replace(/\r?\n/g, "<br>")}</td>
                </tr>
              </table>
              <div style="padding-top:22px;">${button(replyTo, "Reply by email", "background-color:#0b5cff;border:1px solid #0b5cff;color:#ffffff;")}${phone ? button(call, "Call", "background-color:#ffffff;border:1px solid #0b5cff;color:#0b5cff;") : ""}</div>
            </td>
          </tr>
          <tr>
            <td bgcolor="#f8faff" align="center" style="${FONT}padding:16px 28px;border-top:1px solid #e3e9f5;border-radius:0 0 16px 16px;font-size:13px;line-height:19px;color:#5b6785;">Sent from the contact form on ${link(SITE, "your portfolio")}</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { text, html };
};
