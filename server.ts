import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const DATA_DIR = path.join(__dirname, 'data');

interface StoredRecord {
  id: string;
  receivedAt: string;
  [key: string]: unknown;
}

async function appendRecord(filename: string, record: StoredRecord): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const filePath = path.join(DATA_DIR, filename);
    let existing: StoredRecord[] = [];
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');
  } catch (err) {
    console.error(`Failed to persist record to ${filename}:`, err);
  }
}

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^\S+@\S+\.\S+$/.test(email.trim());
}

function cleanStr(val: unknown, maxLen = 2000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      company: 'US REPAIRS LLC',
      brand: 'usrepairs.us',
      emailRelayConfigured: Boolean(process.env.SMTP_HOST)
    });
  });

  app.post('/api/contact', async (req, res) => {
    const body = req.body ?? {};
    // Anti-spam honeypot check
    if (cleanStr(body.website_honeypot)) {
      res.status(200).json({ ok: true, filtered: true });
      return;
    }

    const fullName = cleanStr(body.fullName, 120);
    const businessName = cleanStr(body.businessName, 160);
    const email = cleanStr(body.email, 160);
    const phone = cleanStr(body.phone, 40);
    const serviceRequired = cleanStr(body.serviceRequired, 120);
    const message = cleanStr(body.message, 4000);

    if (!fullName) {
      res.status(400).json({ ok: false, error: 'Full Name is required.' });
      return;
    }
    if (!businessName) {
      res.status(400).json({ ok: false, error: 'Business Name is required.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'A valid Email Address is required.' });
      return;
    }
    if (!phone || phone.replace(/\D/g, '').length < 7) {
      res.status(400).json({ ok: false, error: 'A valid Phone Number is required.' });
      return;
    }
    if (!serviceRequired) {
      res.status(400).json({ ok: false, error: 'Please select a Service Required.' });
      return;
    }
    if (!message || message.length < 10) {
      res.status(400).json({ ok: false, error: 'Please include a message of at least 10 characters.' });
      return;
    }

    const referenceId = `INQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const receivedAt = new Date().toISOString();

    await appendRecord('contact_inquiries.json', {
      id: referenceId,
      receivedAt,
      fullName,
      businessName,
      email,
      phone,
      serviceRequired,
      message
    });

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt: new Date(receivedAt).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }),
      deliveryMode: process.env.SMTP_HOST ? 'email-queued' : 'server-recorded',
      fullName,
      businessName,
      email,
      phone,
      serviceRequired
    });
  });

  app.post('/api/audit', async (req, res) => {
    const body = req.body ?? {};
    if (cleanStr(body.honeypot)) {
      res.status(200).json({ ok: true, filtered: true });
      return;
    }

    const fullName = cleanStr(body.fullName, 120);
    const businessName = cleanStr(body.businessName, 160);
    const businessWebsite = cleanStr(body.businessWebsite, 240);
    const email = cleanStr(body.email, 160);
    const phone = cleanStr(body.phone, 40);
    const primaryGoal = cleanStr(body.primaryGoal, 160);
    const monthlyBudget = cleanStr(body.monthlyBudget, 80);
    const additionalInfo = cleanStr(body.additionalInfo, 2000);
    const servicesInterested = Array.isArray(body.servicesInterested)
      ? body.servicesInterested.map((s: unknown) => cleanStr(s, 100)).filter(Boolean)
      : [];

    if (!fullName || !businessName || !businessWebsite || !isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please complete all required audit request fields.' });
      return;
    }

    const ticketNumber = `AUDIT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const receivedAt = new Date().toISOString();

    await appendRecord('audit_requests.json', {
      id: ticketNumber,
      receivedAt,
      fullName,
      businessName,
      businessWebsite,
      email,
      phone,
      primaryGoal,
      servicesInterested,
      monthlyBudget,
      additionalInfo
    });

    res.status(201).json({
      ok: true,
      ticketNumber,
      submittedAt: new Date(receivedAt).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }),
      businessName,
      businessWebsite,
      contactName: fullName,
      email,
      phone,
      primaryGoal,
      monthlyBudget,
      reviewWindow: 'Within 1 Business Day (24h SLA)'
    });
  });

  app.post('/api/booking', async (req, res) => {
    const body = req.body ?? {};
    const name = cleanStr(body.name, 120);
    const email = cleanStr(body.email, 160);
    const businessWebsite = cleanStr(body.businessWebsite, 240);
    const preferredDate = cleanStr(body.preferredDate, 40);
    const preferredTime = cleanStr(body.preferredTime, 40);
    const consultationTopic = cleanStr(body.consultationTopic, 160);
    const additionalDetails = cleanStr(body.additionalDetails, 2000);

    if (!name || !isValidEmail(email) || !businessWebsite || !preferredDate) {
      res.status(400).json({ ok: false, error: 'Please complete all required consultation fields.' });
      return;
    }

    const bookingId = `CALL-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const receivedAt = new Date().toISOString();

    await appendRecord('strategy_bookings.json', {
      id: bookingId,
      receivedAt,
      name,
      email,
      businessWebsite,
      preferredDate,
      preferredTime,
      consultationTopic,
      additionalDetails
    });

    res.status(201).json({
      ok: true,
      bookingId,
      bookedAt: new Date(receivedAt).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }),
      clientName: name,
      businessWebsite,
      email,
      sessionDate: preferredDate,
      sessionTime: preferredTime,
      topic: consultationTopic,
      advisor: 'Senior Strategy Consultant'
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`US REPAIRS LLC (usrepairs.us) server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
