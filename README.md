## Live Demo- "https://ganesh-sabale-portfolio.netlify.app/"

## Contact form

The form sends its messages with Nodemailer, from the Netlify function in `netlify/functions/contact.js`.

1. Turn on 2-Step Verification for the Gmail account, then make an app password at https://myaccount.google.com/apppasswords
2. On your computer: copy `.env.example` to `.env`, fill in both values, and restart `npm start` (needs Node 20 or newer installed).
3. On Netlify: add `GMAIL_USER` and `GMAIL_APP_PASSWORD` under Project configuration > Environment variables, then deploy again.
