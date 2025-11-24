// models/Conversation.js
const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  lyrics: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  theme: {
    type: String,
    default: '',
  },
  mood: {
    type: String,
    default: '',
  },
  artistInfluence: {
    type: String,
    default: '',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Conversation', conversationSchema);