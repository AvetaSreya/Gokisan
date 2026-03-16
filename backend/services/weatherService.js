const axios = require('axios');
const config = require('../config/env');

const getWeather = async (city) => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${config.OPENWEATHER_API_KEY}&units=metric`;
    const response = await axios.get(url);
    const data = response.data;

    // Extract relevant weather data
    return {
      city: data.name,
      temperature: data.main.temp, // in Celsius
      humidity: data.main.humidity, // in %
      rainfall: data.rain ? data.rain['1h'] || 0 : 0 // rainfall in last hour, if available
    };
  } catch (error) {
    throw new Error('Failed to fetch weather data: ' + error.message);
  }
};

module.exports = { getWeather };