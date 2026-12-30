import express from 'express';
import authRoutes from './routes/auth.js';
import { generateTickets } from './services/ticketService.js';

export function createApp({ User, secret }) {
  const app = express();
  app.use(express.json({ limit: '10kb' }));
  app.get('/api/health', (req, res) => res.json({ ok: true }));
  app.get('/api/tickets/preview', (req, res) => res.json(generateTickets(1)[0]));
  app.use('/api/auth', authRoutes(User, secret));
  return app;
}
