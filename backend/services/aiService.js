const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function getAIResponse(question) {
  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest"
    });

    const result = await model.generateContent(
      `You are an agriculture expert helping farmers.

Give practical advice for the following question:

${question}`
    );

    return result.response.text();

  } catch (error) {
    console.error("Gemini error:", error);
    throw new Error("Failed to get AI response");
  }
}

module.exports = { getAIResponse };