import nodemailer from "nodemailer";
import { handler } from "../netlify/functions/contact";

jest.mock("nodemailer", () => ({ createTransport: jest.fn() }));

const message = { name: "Asha", email: "asha@example.com", phone: "+91 98765 43210", subject: "Job", message: "Hello" };
const post = (data) =>
  handler({
    httpMethod: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
let sendMail;

beforeEach(() => {
  process.env.GMAIL_USER = "owner@example.com";
  process.env.GMAIL_APP_PASSWORD = "abcd efgh";
  sendMail = jest.fn(() => Promise.resolve());
  nodemailer.createTransport.mockReturnValue({ sendMail });
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => console.error.mockRestore());

test("emails the owner, and Reply goes to the visitor", async () => {
  expect((await post(message)).statusCode).toBe(200);
  const mail = sendMail.mock.calls[0][0];
  expect(mail.to).toBe("owner@example.com");
  expect(mail.replyTo).toEqual({ name: "Asha", address: "asha@example.com" });
  expect(mail.subject).toBe("Portfolio: Job");
  expect(mail.text).toBe(
    "Name: Asha\nEmail: asha@example.com\nMobile: +91 98765 43210\nSubject: Job\n\nHello"
  );
});

test("the mobile number and subject may be left out", async () => {
  expect((await post({ ...message, phone: "", subject: "" })).statusCode).toBe(200);
  const mail = sendMail.mock.calls[0][0];
  expect(mail.subject).toBe("Portfolio: message from Asha");
  expect(mail.text).toContain("Mobile: not given");
});

test("shows what the visitor typed as plain text in the designed email", async () => {
  await post({ ...message, name: "<b>Asha</b>", message: "Line 1\n<script>alert(1)</script>" });
  const { html } = sendMail.mock.calls[0][0];
  expect(html).toContain("&lt;b&gt;Asha&lt;/b&gt;");
  expect(html).toContain("Line 1<br>&lt;script&gt;");
  expect(html).not.toContain("<script>");
  expect(html).toContain("mailto:asha@example.com");
  expect(html).toContain("tel:+919876543210");
});

test("refuses bad messages", async () => {
  const bad = [
    { ...message, name: " " },
    { ...message, message: "" },
    { ...message, email: "asha" },
    { ...message, email: "a@example.com, b@example.com" },
    { ...message, message: "x".repeat(5001) },
    { ...message, phone: "12345" },
    { ...message, phone: "call me" },
    { ...message, name: { a: 1 } },
    null,
  ];
  for (const data of bad) expect((await post(data)).statusCode).toBe(400);
  expect(sendMail).not.toHaveBeenCalled();
});

test("ignores robots", async () => {
  expect((await post({ ...message, website: "spam" })).statusCode).toBe(200);
  expect(sendMail).not.toHaveBeenCalled();
});

test("reports a failure when the email cannot be sent", async () => {
  sendMail.mockReturnValue(Promise.reject(new Error("Invalid login")));
  expect((await post(message)).statusCode).toBe(502);
  delete process.env.GMAIL_APP_PASSWORD;
  expect((await post(message)).statusCode).toBe(500);
});
