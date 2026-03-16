const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post("/", async (req, res) => {
  try {

    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        error: "Question is required"
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest"
    });

    const result = await model.generateContent(question);

    const reply = result.response.text();

    res.json({ reply });

  } catch (error) {
    console.error("Gemini error:", error);

    res.status(500).json({
      error: "Failed to get AI response"
    });
  }
});

module.exports = router;