import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  profilePicture: String,
  stats: { gamesPlayed: { type: Number, default: 0 }, wins: { type: Number, default: 0 } },
}, { timestamps: true });

export default mongoose.model('User', schema);
