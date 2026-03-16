const aiService = require('../services/aiService');

const chat = async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const reply = await aiService.getResponse(question);
    return res.json({ reply });
  } catch (error) {
    console.error('Chatbot error:', error);
    return res.status(500).json({ error: 'Failed to get AI response' });
  }
};

module.exports = { chat };