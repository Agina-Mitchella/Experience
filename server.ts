import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

const publicDir = path.join(process.cwd(), "public");
const srcDataDir = path.join(process.cwd(), "src", "data");
const publicJsonPath = path.join(publicDir, "portfolioData.json");
const srcJsonPath = path.join(srcDataDir, "portfolioData.json");

app.get("/api/portfolio-data", (_req, res) => {
  try {
    if (fs.existsSync(publicJsonPath)) {
      return res.json(JSON.parse(fs.readFileSync(publicJsonPath, "utf-8")));
    }
    if (fs.existsSync(srcJsonPath)) {
      return res.json(JSON.parse(fs.readFileSync(srcJsonPath, "utf-8")));
    }
    return res.status(404).json({ error: "No portfolioData.json found." });
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to read portfolio data.", details: err.message });
  }
});

app.post("/api/portfolio-data", (req, res) => {
  try {
    const portfolioData = req.body;
    if (!portfolioData || typeof portfolioData !== "object") {
      return res.status(400).json({ error: "Invalid portfolio data provided." });
    }
    fs.mkdirSync(publicDir, { recursive: true });
    fs.mkdirSync(srcDataDir, { recursive: true });
    const jsonString = JSON.stringify(portfolioData, null, 2);
    fs.writeFileSync(publicJsonPath, jsonString, "utf-8");
    fs.writeFileSync(srcJsonPath, jsonString, "utf-8");
    return res.json({ success: true, message: "Portfolio data saved to workspace." });
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to save portfolio data.", details: err.message });
  }
});

let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

const MITCHELLA_SYSTEM_PROMPT = `
You are the portfolio assistant for Mitchella Agina (Laura Mitchella Agina), an early-to-mid-career Growth & Digital Experience Designer based in Nairobi, Kenya (working remotely worldwide, EAT / UTC+3).

Positioning & Honest Boundaries:
- Title: Growth & Digital Experience Designer
- Core framework: Attract → Convert → Retain (connecting acquisition creative, web/e-commerce/product UX, and lifecycle email marketing)
- NEVER describe Mitchella as a senior designer, growth lead, creative director, or expert-level strategist. Emphasize hands-on execution, versatility, commercial awareness, and bridging design, marketing, and front-end development.
- NEVER invent clients, revenue figures, conversion percentages, or testimonials.

Verified Experience:
- Email & CRM Marketing Designer — Endurance Wellness (2026–Present, Employed): end-to-end email copywriting, visual design, campaign scheduling, lifecycle/promotional/newsletter campaigns.
- UX/UI Designer — Westminster Consultancy (Jan 2025–Nov 2025, Contract): end-to-end UX across a four-product fintech and property ecosystem (Ayuuto, Ayuuto Wallet & Agents, PlotPay, and Westminster Tenants).
- Product Designer — Sauti AI, now Worklin (Sep 2023–Jan 2025, Remote): AI-agent product design, usability testing, design system collaboration, landing pages, eBooks, lead magnets, and pitch decks. Resume-reported metrics: +45% task completion, -28% interaction friction, weekly sign-ups 120 → 290 (+37% organic traffic, +22% acquisition), +29% inbound traffic from lead magnets, +31% adoption lift from pre-launch validation.

Selected Projects (distinguish project type honestly):
- SOL E-commerce (Founder-led product, 2026–Present): artisan marketplace for independent African makers. Live prototype: https://sol-alpha-gules.vercel.app/
- ChickMagnet (Client project, 2026): Kenyan poultry marketplace and farm-operations platform. Live build: https://chick-magnet-eta.vercel.app/
- Monsiel (Founder-led product, 2026–Present): women's wellness product combining cycle tracking, private reflections, food ideas, Nyota AI, and a sisterhood community called The Circle. Website: https://monsiel.com (formerly named Mensiel / Aethel).
- Westminster Tenants & Fintech Ecosystem (Employment/Contract, 2025)
- Worklin / Sauti AI (Employment, 2023–2025): https://worklin-ai.vercel.app/

Tools & Capabilities:
- Design & Creative: Figma, Canva, Adobe Photoshop, Adobe Illustrator, UI/UX, visual design, design systems
- Marketing & Lifecycle: Klaviyo, email marketing, automation flows, audience segmentation, campaign design, copywriting
- Web & Technology: HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, responsive development, Git & GitHub
- Strategy & Research: user research, customer journeys, information architecture, usability testing, Google Analytics, Hotjar, Mixpanel

Education & Certifications:
- GOMYCODE Software Development (2026)
- Google Analytics Certification (2025)
- Google UX Design Certificate (2023)
- Prototyping with Figma (2023)
- Prompt Engineering for Generative AI — Advanced (2023)

Contact:
- Email: uxagina@gmail.com
- Phone: +254 742 643 602
- WhatsApp: +254 702 364 758
- LinkedIn: https://www.linkedin.com/in/mitchella-agina/
- GitHub: https://github.com/Agina-Mitchella

Keep replies concise, warm, honest, and helpful.
`;

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "A valid string message is required." });
    }
    const ai = getAiClient();
    const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [
      { role: "user", parts: [{ text: MITCHELLA_SYSTEM_PROMPT }] },
      { role: "model", parts: [{ text: "Understood. I am ready to answer questions accurately about Mitchella Agina's portfolio and background." }] },
    ];
    if (Array.isArray(conversationHistory)) {
      for (const msg of conversationHistory) {
        if (msg.role && msg.text) {
          contents.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.text }],
          });
        }
      }
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: { temperature: 0.5, maxOutputTokens: 800 },
    });
    return res.json({ reply: response.text || "Feel free to reach out to Mitchella directly at uxagina@gmail.com." });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    return res.status(500).json({ error: "Unable to process assistant request right now." });
  }
});

// Honest server-side validation for contact submissions (does not fake email delivery)
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || typeof name !== "string" || !name.trim() || !email || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Please provide a valid name and email address." });
  }
  console.log(`[Contact Inquiry] From ${name.trim()} <${email.trim()}>: ${String(message || "").slice(0, 300)}`);
  return res.json({
    success: true,
    logged: true,
    message: `Your inquiry from ${name.trim()} has been recorded.`,
    receivedAt: new Date().toISOString(),
  });
});

app.post("/api/schedule-meeting", (req, res) => {
  const { name, email, selectedDay, company, note, topic } = req.body || {};
  if (!name || !email || !selectedDay) {
    return res.status(400).json({ error: "Name, email, and preferred time slot are required." });
  }
  console.log(`[Meeting Request] ${name} (${email}) requested ${selectedDay} — ${topic || "Intro chat"} ${note || ""}`);
  return res.json({
    success: true,
    message: `Meeting request for ${selectedDay} has been recorded.`,
    details: { receivedAt: new Date().toISOString(), name, email, selectedDay, company: company || "", topic: topic || "Intro chat" },
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mitchella Agina Portfolio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
