const { spawn } = require("child_process");
const path = require("path");

/*
 * Lets the contact form work with `npm start`, as it does on Netlify.
 * The project runs on its own old Node, which Nodemailer does not support, so
 * the function runs on the Node installed on the computer (20 or newer).
 */
const SCRIPT = path.join(__dirname, "..", "netlify", "runLocally.js");
const MAX_BODY = 100000;

module.exports = (app) => {
  app.use("/.netlify/functions/contact", (request, response) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", (part) => {
      if (body.length < MAX_BODY) body += part;
    });
    request.on("end", () => {
      const child = spawn(process.env.npm_node_execpath || "node", [SCRIPT], {
        stdio: ["pipe", "pipe", "inherit"],
      });
      let output = "";
      const fail = (error) => {
        if (response.headersSent) return;
        console.error("Contact form:", error.message);
        response.status(500).json({ error: "Not sent" });
      };
      child.on("error", fail);
      child.stdin.on("error", fail);
      child.stdout.on("data", (part) => (output += part));
      child.on("close", () => {
        try {
          const result = JSON.parse(output);
          response.status(result.statusCode).set(result.headers).send(result.body);
        } catch (error) {
          fail(error);
        }
      });
      child.stdin.end(
        JSON.stringify({ httpMethod: request.method, headers: request.headers, body })
      );
    });
  });
};
