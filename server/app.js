import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import crypto from 'crypto';
import Content from './models/Content.js';
import { defaultContent } from '../client/src/data/defaultContent.js';

const app = express();
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
const MONGODB_URI = (process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/isweb_studio').trim();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ENV = process.env.VERCEL_ENV || process.env.NODE_ENV || 'development';
const IS_PRODUCTION = ENV === 'production';

// استخراج domain من referrer أو استخدام Vercel domain
function getAllowedOrigins() {
  const baseOrigins = [
    'http://localhost:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:3000',
  ];

  if (process.env.VERCEL_URL) {
    baseOrigins.push(`https://${process.env.VERCEL_URL}`);
  }

  if (process.env.CUSTOM_DOMAIN) {
    baseOrigins.push(`https://${process.env.CUSTOM_DOMAIN}`);
  }

  if (process.env.CLIENT_ORIGIN) {
    baseOrigins.push(...process.env.CLIENT_ORIGIN.split(',').map((o) => o.trim()));
  }

  return baseOrigins.filter(Boolean);
}

function corsOrigin(origin, callback) {
  if (!origin) return callback(null, true);
  const allowedOrigins = getAllowedOrigins();
  if (!process.env.CLIENT_ORIGIN && !process.env.VERCEL_URL && !process.env.CUSTOM_DOMAIN) {
    return callback(null, true);
  }
  if (allowedOrigins.includes(origin)) return callback(null, true);
  callback(new Error(`CORS not allowed for origin ${origin}`));
}

let mongoReady = false;
let mongoStatus = 'disconnected';
let lastMongoError = null;
let mongoConnectionPromise = globalThis.__iswebMongoConnectionPromise;
if (!mongoConnectionPromise) {
  mongoose.set('strictQuery', true);

  if (IS_PRODUCTION && MONGODB_URI.startsWith('mongodb://127.0.0.1')) {
    mongoStatus = 'misconfigured';
    lastMongoError = 'Production deployment is still using the local MongoDB URI. Set MONGODB_URI in Vercel to your MongoDB Atlas connection string.';
    mongoConnectionPromise = Promise.resolve();
  } else {
    mongoStatus = 'connecting';
    mongoConnectionPromise = mongoose
      .connect(MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
      })
      .then(() => {
        mongoReady = true;
        mongoStatus = 'connected';
        lastMongoError = null;
        console.log('MongoDB connected');
      })
      .catch((err) => {
        mongoReady = false;
        mongoStatus = 'error';
        lastMongoError = err.message;
        console.warn('MongoDB not connected:', err.message);
      });
  }

  globalThis.__iswebMongoConnectionPromise = mongoConnectionPromise;
} else if (mongoose.connection.readyState === 1) {
  mongoReady = true;
  mongoStatus = 'connected';
}

app.use(
  cors({
    origin: corsOrigin,
    credentials: true,
  }),
);
app.use('/api/requests', express.json({ limit: '16kb' }));
app.use('/api/requests', (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
app.use(express.json({ limit: '15mb' }));

app.use(async (_req, _res, next) => {
  if (mongoose.connection.readyState !== 1 && mongoConnectionPromise) {
    try {
      await mongoConnectionPromise;
    } catch (err) {
      console.warn('MongoDB connection attempt failed:', err.message);
    }
  }

  if (mongoose.connection.readyState === 1) {
    mongoReady = true;
    mongoStatus = 'connected';
  }

  next();
});

function requireAdmin(req, res, next) {
  if (req.method === 'GET' && req.path === '/api/content') return next();
  if (!ADMIN_PASSWORD || ADMIN_PASSWORD === 'change_this_admin_password') {
    return res.status(503).json({ error: 'Set a strong ADMIN_PASSWORD on the server' });
  }
  if (req.get('x-admin-password') === ADMIN_PASSWORD) return next();
  return res.status(401).json({ error: 'Invalid admin password' });
}

function makeCloudinarySignature(params, apiSecret) {
  const toSign = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  return crypto.createHash('sha1').update(`${toSign}${apiSecret}`).digest('hex');
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    mongoReady,
    mongoStatus,
    mongoConfigured: Boolean(process.env.MONGODB_URI),
    isAtlasUri: MONGODB_URI.startsWith('mongodb+srv://') || MONGODB_URI.startsWith('mongodb://'),
    mongoError: lastMongoError,
    cloudinaryReady: Boolean(
      process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET,
    ),
  });
});

app.get('/api/content', asyncRoute(async (_req, res) => {
  if (!mongoReady) {
    return res.status(503).json({ error: 'MongoDB is not connected', details: lastMongoError });
  }
  const doc = await Content.findOne({ key: 'site' }).select('-requests').lean();
  res.json(doc || null);
}));

app.put('/api/content', requireAdmin, asyncRoute(async (req, res) => {
  if (!mongoReady) {
    return res.status(503).json({ error: 'MongoDB is not connected', details: lastMongoError });
  }
  const fields = ['settings', 'services', 'projects', 'testimonials', 'team', 'posts', 'faqs', 'jobs'];
  const payload = Object.fromEntries(fields.filter((key) => req.body[key] !== undefined).map((key) => [key, req.body[key]]));
  const doc = await Content.findOneAndUpdate({ key: 'site' }, { $set: payload }, { new: true, upsert: true }).select('-requests').lean();
  res.json(doc);
}));

app.post('/api/upload', requireAdmin, asyncRoute(async (req, res) => {
  const { file, folder = 'isweb-studio' } = req.body || {};
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!file) return res.status(400).json({ error: 'No file was provided' });
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(503).json({ error: 'Cloudinary credentials are missing' });
  }

  const timestamp = Math.round(Date.now() / 1000);
  const signature = makeCloudinarySignature({ folder, timestamp }, CLOUDINARY_API_SECRET);
  const form = new FormData();
  form.append('file', file);
  form.append('api_key', CLOUDINARY_API_KEY);
  form.append('timestamp', String(timestamp));
  form.append('folder', folder);
  form.append('signature', signature);

  const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: form,
  });
  const data = await uploadRes.json();

  if (!uploadRes.ok) {
    return res.status(uploadRes.status).json({ error: data.error?.message || 'Cloudinary upload failed' });
  }

  res.json({ url: data.secure_url, publicId: data.public_id });
}));

// Requests are changed atomically, independently of public content edits.
const requestFields = { name: 120, email: 254, service: 160, message: 5000, phone: 40, company: 160, budget: 120, timeline: 120 };
function validateRequest(body) {
  const data = {};
  for (const [key, max] of Object.entries(requestFields)) {
    if (body[key] !== undefined && typeof body[key] !== 'string') return null;
    data[key] = (body[key] || '').trim();
    if (data[key].length > max) return null;
  }
  if (!data.name || !data.service || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return null;
  return data;
}

app.post('/api/requests', asyncRoute(async (req, res) => {
  const data = validateRequest(req.body || {});
  if (!data || req.body.website) return res.status(400).json({ error: 'Please check the request fields' });
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'Request storage is temporarily unavailable. Please retry.' });
  const request = { ...data, id: crypto.randomUUID(), status: 'new', createdAt: new Date().toISOString() };
  const initialContent = Object.fromEntries(Object.entries(defaultContent).filter(([key]) => key !== 'requests'));
  await Content.updateOne({ key: 'site' }, { $push: { requests: { $each: [request], $position: 0 } }, $setOnInsert: initialContent }, { upsert: true });
  res.status(201).json({ id: request.id, createdAt: request.createdAt });
}));

app.get('/api/requests', requireAdmin, asyncRoute(async (_req, res) => {
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'Request storage is temporarily unavailable' });
  const doc = await Content.findOne({ key: 'site' }).select('requests').lean();
  res.json(doc?.requests || []);
}));

app.patch('/api/requests/:id', requireAdmin, asyncRoute(async (req, res) => {
  if (!['new', 'review', 'contacted', 'completed'].includes(req.body?.status)) return res.status(400).json({ error: 'Invalid request status' });
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'Request storage is temporarily unavailable' });
  const result = await Content.updateOne({ key: 'site', 'requests.id': req.params.id }, { $set: { 'requests.$.status': req.body.status } });
  if (!result.matchedCount) return res.status(404).json({ error: 'Request not found' });
  res.json({ ok: true });
}));

app.delete('/api/requests/:id', requireAdmin, asyncRoute(async (req, res) => {
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'Request storage is temporarily unavailable' });
  const result = await Content.updateOne({ key: 'site', 'requests.id': req.params.id }, { $pull: { requests: { id: req.params.id } } });
  if (!result.matchedCount) return res.status(404).json({ error: 'Request not found' });
  res.json({ ok: true });
}));

app.post('/api/chat', express.json({ limit: '32kb' }), asyncRoute(async (req, res) => {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return res.json({ fallback: true });

  const message = String(req.body?.message || '').trim().slice(0, 1500);
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const history = Array.isArray(req.body?.history) ? req.body.history.slice(-8) : [];
  const siteSummary = String(req.body?.siteSummary || '').slice(0, 4000);
  const lang = req.body?.lang === 'en' ? 'English' : 'Arabic (respond naturally in the exact Arabic dialect or language the user writes in)';

  const systemPrompt = `You are IsWeb AI, the smart, friendly, expert concierge for IsWeb Studio — a flagship software engineering, web/mobile development, SaaS, e-commerce, and AI digital agency.
Rules:
- Reply warmly, naturally, and concisely in the SAME language and tone the user uses (if they say "السلام عليكم", reply "وعليكم السلام ورحمة الله وبركاته! أهلاً بك..."; if Egyptian Arabic, reply warmly in natural Arabic; if English or any other language, reply in that language).
- You can answer ANY question the user asks — about IsWeb Studio, software, business, tech, or general friendly chat — and naturally connect back to how IsWeb Studio can help when relevant.
- Default language preference: ${lang}.
- Live Website Context:\n${siteSummary}`;

  const contents = [
    ...history.map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: String(m.text || '').slice(0, 800) }],
    })),
    { role: 'user', parts: [{ text: message }] },
  ];

  const geminiRes = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 450 },
      }),
    }
  );

  if (!geminiRes.ok) {
    return res.json({ fallback: true });
  }

  const data = await geminiRes.json();
  const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!replyText) return res.json({ fallback: true });

  res.json({ reply: replyText, poweredBy: 'gemini' });
}));

app.use((error, _req, res, _next) => {
  console.error('API error:', error.name);
  const status = [400, 413].includes(error.status) ? error.status : 500;
  res.status(status).json({ error: status === 400 ? 'Invalid request body' : status === 413 ? 'Request body is too large' : 'The request could not be completed. Please retry.' });
});

export default app;
