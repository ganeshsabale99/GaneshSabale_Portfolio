/* Runs the contact function once for `npm start` (see src/setupProxy.js). */
const { handler } = require("./functions/contact");

let input = "";
process.stdin.on("data", (part) => (input += part));
process.stdin.on("end", async () => {
  process.stdout.write(JSON.stringify(await handler(JSON.parse(input))));
});
