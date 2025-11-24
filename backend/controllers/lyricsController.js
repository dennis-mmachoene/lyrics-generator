// ============================================================================
// CONTROLLERS/LYRICSCONTROLLER.JS - Enhanced with Caching & Metrics
// ============================================================================
const { generateLyrics } = require('../services/geminiService');
const Conversation = require('../models/Conversation');
const { AppError } = require('../utils/appError');
const { logger } = require('../utils/logger');

exports.generate = async (req, res, next) => {
  const startTime = Date.now();
  
  try {
    const { prompt, genre, theme, mood, artistInfluence } = req.body;
    const userId = req.user.userId;

    // Validation
    if (!prompt?.trim() || !genre?.trim()) {
      throw new AppError('Please provide prompt and genre', 400);
    }

    if (prompt.length > 1000) {
      throw new AppError('Prompt is too long (max 1000 characters)', 400);
    }

    // Generate lyrics using Gemini
    const lyrics = await generateLyrics(
      prompt.trim(), 
      genre.trim(), 
      theme?.trim(), 
      mood?.trim(), 
      artistInfluence?.trim()
    );

    const generationTime = Date.now() - startTime;

    // Save to database
    const conversation = await Conversation.create({
      userId,
      prompt: prompt.trim(),
      lyrics,
      genre: genre.trim(),
      theme: theme?.trim() || '',
      mood: mood?.trim() || '',
      artistInfluence: artistInfluence?.trim() || '',
      metadata: {
        generationTime,
        modelVersion: 'gemini-flash-lite',
      },
    });

    logger.info(`Lyrics generated for user ${userId} in ${generationTime}ms`);

    res.status(200).json({
      success: true,
      message: 'Lyrics generated successfully',
      data: {
        id: conversation._id,
        lyrics,
        genre,
        prompt,
        timestamp: conversation.timestamp,
        generationTime,
      },
    });
  } catch (error) {
    logger.error(`Lyrics generation failed: ${error.message}`);
    next(error);
  }
};