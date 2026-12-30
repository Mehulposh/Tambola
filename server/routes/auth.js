import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { requireAuth } from '../middleware/auth.js';

const email = z.string().trim().toLowerCase().pipe(z.email());
// bcrypt only reads the first 72 bytes, so longer passwords are rejected.
const password = z.string().min(8).refine((p) => Buffer.byteLength(p) <= 72);
const registerSchema = z.object({ name: z.string().trim().min(2).max(30), email, password });
const loginSchema = z.object({ email, password });

const publicUser = (u) => ({ id: String(u._id), name: u.name, email: u.email, stats: u.stats });

export default function authRoutes(User, secret) {
  const router = Router();
  const limit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 });
  const session = (u) => ({
    token: jwt.sign({}, secret, { subject: String(u._id), expiresIn: '7d' }),
    user: publicUser(u),
  });

  router.post('/register', limit, async (req, res) => {
    const body = registerSchema.safeParse(req.body);
    if (!body.success) return res.status(400).json({ error: 'Enter a name (2-30), valid email and password (8-72)' });
    const { name, email, password } = body.data;
    try {
      const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
      res.status(201).json(session(user));
    } catch (err) {
      if (err.code !== 11000) throw err;
      res.status(409).json({ error: 'Email already registered' });
    }
  });

  router.post('/login', limit, async (req, res) => {
    const body = loginSchema.safeParse(req.body);
    const user = body.success && await User.findOne({ email: body.data.email });
    if (!user || !(await bcrypt.compare(body.data.password, user.passwordHash)))
      return res.status(401).json({ error: 'Wrong email or password' });
    res.json(session(user));
  });

  router.get('/me', requireAuth(secret), async (req, res) => {
    const user = await User.findById(req.userId);
    if (!user) return res.status(401).json({ error: 'Please log in' });
    res.json({ user: publicUser(user) });
  });

  return router;
}
