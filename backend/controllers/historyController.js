// ============================================================================
// CONTROLLERS/HISTORYCONTROLLER.JS - Enhanced with Pagination
// ============================================================================
const Conversation = require('../models/Conversation');
const { AppError } = require('../utils/appError');

exports.getHistory = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Validate pagination params
    if (limit > 100) {
      throw new AppError('Limit cannot exceed 100', 400);
    }

    const [conversations, total] = await Promise.all([
      Conversation.find({ userId, isDeleted: false })
        .sort({ timestamp: -1 })
        .skip(skip)
        .limit(limit)
        .select('prompt lyrics genre theme mood artistInfluence timestamp metadata')
        .lean(),
      Conversation.countDocuments({ userId, isDeleted: false }),
    ]);

    res.status(200).json({
      success: true,
      count: conversations.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: conversations,
    });
  } catch (error) {
    next(error);
  }
};

exports.getConversation = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const conversation = await Conversation.findOne({ 
      _id: id, 
      userId,
      isDeleted: false,
    });

    if (!conversation) {
      throw new AppError('Conversation not found', 404);
    }

    res.status(200).json({
      success: true,
      data: conversation,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteHistory = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const conversation = await Conversation.findOne({ 
      _id: id, 
      userId,
      isDeleted: false,
    });

    if (!conversation) {
      throw new AppError('Conversation not found', 404);
    }

    // Soft delete
    await conversation.softDelete();

    res.status(200).json({
      success: true,
      message: 'Conversation deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

exports.clearHistory = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    await Conversation.updateMany(
      { userId, isDeleted: false },
      { isDeleted: true }
    );

    res.status(200).json({
      success: true,
      message: 'All conversations deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};