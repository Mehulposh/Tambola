import mongoose from 'mongoose';
import { createApp } from './app.js';
import User from './models/User.js';
import dotenv from 'dotenv'

dotenv.config()



const { MONGODB_URI, JWT_SECRET, PORT = 4000 } = process.env;
if (!MONGODB_URI || !JWT_SECRET || JWT_SECRET.length < 32) {
  console.error('Set MONGODB_URI and JWT_SECRET (32+ characters) in server/.env');
  process.exit(1);
}
await mongoose.connect(MONGODB_URI);
await User.init(); // make sure the unique email index exists
createApp({ User, secret: JWT_SECRET }).listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
