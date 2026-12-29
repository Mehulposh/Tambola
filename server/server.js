import express from 'express';
import { generateTickets } from './services/ticketService.js';

const app = express();
app.get('/api/health', (req, res) => res.json({ ok: true }));
// Development preview only; Phase 3 replaces this with authorized, persisted tickets.
app.get('/api/tickets/preview', (req, res) => res.json(generateTickets(1)[0]));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API on http://localhost:${port}`));
