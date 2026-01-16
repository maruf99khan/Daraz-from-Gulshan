const asyncHandler = require('express-async-handler');
const Message = require('../models/Message');

// @desc    Create new message
// @route   POST /api/messages
// @access  Public
const createMessage = asyncHandler(async (req, res) => {
    const { name, email, message } = req.body;

    const msg = new Message({
        name,
        email,
        message,
    });

    const createdMessage = await msg.save();
    res.status(201).json(createdMessage);
});

// @desc    Get all messages
// @route   GET /api/messages
// @access  Private/Admin
const getMessages = asyncHandler(async (req, res) => {
    const messages = await Message.find({});
    res.json(messages);
});

module.exports = { createMessage, getMessages };
