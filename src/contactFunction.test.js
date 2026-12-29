import nodemailer from "nodemailer";
import { handler } from "../netlify/functions/contact";

jest.mock("nodemailer", () => ({ createTransport: jest.fn() }));

const message = { name: "Asha", email: "asha@example.com", subject: "Job", message: "Hello" };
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
  expect(mail.text).toContain("Hello");
});

test("refuses bad messages", async () => {
  const bad = [
    { ...message, name: " " },
    { ...message, message: "" },
    { ...message, email: "asha" },
    { ...message, email: "a@example.com, b@example.com" },
    { ...message, message: "x".repeat(5001) },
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
