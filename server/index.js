import { randomUUID } from "node:crypto";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";
import nodemailer from "nodemailer";

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const localEnv = dotenv.config({ path: path.resolve(serverDirectory, "../.env") });
const requestsFile = process.env.DEMO_REQUESTS_FILE
  ? path.resolve(process.env.DEMO_REQUESTS_FILE)
  : path.join(serverDirectory, "data", "demo-requests.jsonl");
const distDirectory = path.resolve(serverDirectory, "../dist");
const app = express();
const allowedTracks = new Set(["java", "python", "testing", "guidance"]);
const trackNames = {
  java: "Java Microservices",
  python: "Python Full-Stack with Agentic AI",
  testing: "Software Testing & Automation",
  guidance: "Course guidance",
};
const smtpUser = process.env.SMTP_USER || "shefalip2206@gmail.com";
const fromAddress = process.env.MAIL_FROM || smtpUser;
const adminEmail = process.env.ADMIN_EMAIL || "shefalip2206@gmail.com";
const smtpPort = Number(process.env.SMTP_PORT) || 465;
const smtpAppPassword = (
  process.env.SMTP_APP_PASSWORD?.trim() || localEnv.parsed?.SMTP_APP_PASSWORD?.trim()
)?.replace(/\s/g, "");
const emailTransporter = smtpAppPassword
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: smtpPort,
      secure: process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE.toLowerCase() === "true"
        : smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpAppPassword,
      },
    })
  : null;

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

const sendDemoEmails = async (request) => {
  const name = escapeHtml(request.name);
  const phone = escapeHtml(request.phone);
  const email = escapeHtml(request.email);
  const track = trackNames[request.track];
  const from = {
    name: process.env.MAIL_FROM_NAME || "WebEngineCreation",
    address: fromAddress,
  };

  await Promise.all([
    emailTransporter.sendMail({
      from,
      to: request.email,
      subject: "We received your free demo request",
      text: `Hi ${request.name},\n\nThanks for requesting a live demo with WebEngineCreation. We received your request for ${track}. Our team will contact you soon at ${request.phone}.\n\nWebEngineCreation`,
      html: `<p>Hi ${name},</p><p>Thanks for requesting a live demo with WebEngineCreation. We received your request for <strong>${track}</strong>.</p><p>Our team will contact you soon at ${phone}.</p><p>WebEngineCreation</p>`,
    }),
    emailTransporter.sendMail({
      from,
      to: adminEmail,
      replyTo: request.email,
      subject: "New free demo request",
      text: `A new demo request was submitted.\n\nName: ${request.name}\nEmail: ${request.email}\nPhone: ${request.phone}\nInterested track: ${track}\nSubmitted: ${request.submittedAt}`,
      html: `<h2>New demo request</h2><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Phone:</strong> ${phone}</p><p><strong>Interested track:</strong> ${track}</p><p><strong>Submitted:</strong> ${request.submittedAt}</p>`,
    }),
  ]);
};

app.use(express.json({ limit: "10kb" }));

app.post("/api/demo-requests", async (req, res) => {
  const { name, phone, email, track } = req.body ?? {};

  if (
    typeof name !== "string" ||
    typeof phone !== "string" ||
    typeof email !== "string" ||
    typeof track !== "string"
  ) {
    return res.status(400).json({ error: "Please complete all fields." });
  }

  const request = {
    id: randomUUID(),
    name: name.trim(),
    phone: phone.trim(),
    email: email.trim().toLowerCase(),
    track: track.trim(),
    submittedAt: new Date().toISOString(),
  };

  if (
    request.name.length < 2 ||
    request.name.length > 100 ||
    !/^[+\d][\d\s()-]{7,18}$/.test(request.phone) ||
    request.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(request.email) ||
    !allowedTracks.has(request.track)
  ) {
    return res.status(400).json({ error: "Please check your details and try again." });
  }

  if (!emailTransporter) {
    return res.status(503).json({
      error: "Email delivery is not configured. Add your Gmail app password to .env and restart the server.",
    });
  }

  try {
    await mkdir(path.dirname(requestsFile), { recursive: true });
    await appendFile(requestsFile, `${JSON.stringify(request)}\n`, "utf8");
  } catch (error) {
    console.error("Unable to save demo request:", error);
    return res.status(500).json({ error: "We couldn't save your request. Please try again." });
  }

  try {
    await sendDemoEmails(request);
    return res.status(201).json({ success: true });
  } catch (error) {
    console.error(`Email delivery failed for demo request ${request.id}:`, error.message);
    return res.status(502).json({
      error: "Your request was saved, but we couldn't send the emails. Please contact us directly instead of submitting again.",
    });
  }
});

app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Please submit valid form data." });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({ error: "The submitted form is too large." });
  }
  console.error("Demo API request failed:", error);
  return res.status(500).json({ error: "The demo service encountered an error. Please try again." });
});

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API endpoint not found." });
});

app.use(express.static(distDirectory));
app.get("*", (_req, res) => {
  res.sendFile(path.join(distDirectory, "index.html"), (error) => {
    if (error && !res.headersSent) {
      res.status(404).send("Website build not found. Run npm run build first.");
    }
  });
});

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => {
  console.log(`WebEngineCreation server listening on port ${port}`);
  console.log(`Demo email delivery: ${emailTransporter ? "configured" : "missing SMTP_APP_PASSWORD"}`);
});
