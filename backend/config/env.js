require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 5000,
  OPENWEATHER_API_KEY: process.env.OPENWEATHER_API_KEY,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY
};