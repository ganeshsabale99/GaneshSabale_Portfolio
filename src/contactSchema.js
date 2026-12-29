/*
 * The rules for a contact message, used twice: by the form, to show what is
 * missing, and by netlify/functions/contact.js, because a check in the browser
 * can be skipped. It uses require() so that both can load it.
 */
const { z } = require("zod");

const text = (max) => z.string().trim().max(max, `Please use at most ${max} characters`);

// 7 to 15 digits, with an optional + in front and spaces, dots, dashes or brackets
const PHONE = /^(\+?([\s().-]*\d){7,15}[\s().-]*)?$/;

module.exports = z.object({
  name: text(100).min(1, "Please enter your name"),
  email: text(200)
    .min(1, "Please enter your email")
    .email("Please enter a valid email, like name@example.com"),
  phone: text(30)
    .regex(PHONE, "Please enter a valid mobile number, like +91 98765 43210")
    .optional(),
  subject: text(150).optional(),
  message: text(5000).min(1, "Please enter a message"),
});
