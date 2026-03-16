require("dotenv").config();
const express = require('express');
const cors = require('cors');
const config = require('./config/env');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root route (API documentation)
app.get("/", (req, res) => {
  res.json({
    message: "🌾 GoKisan AI Farm Management API",
    version: "1.0",
    endpoints: {
      weather: {
        method: "GET",
        url: "/api/weather?city=Chennai",
        description: "Get weather data for a city"
      },
      crops: {
        method: "POST",
        url: "/api/crops",
        body: {
          temperature: "number",
          rainfall: "number",
          soilType: "string"
        },
        description: "Get crop recommendations"
      },
      chatbot: {
        method: "POST",
        url: "/api/chatbot",
        body: {
          question: "string"
        },
        description: "Ask farming questions to AI"
      },
      products: {
        method: "GET",
        url: "/api/products",
        description: "Get all marketplace products"
      },
      addProduct: {
        method: "POST",
        url: "/api/products",
        body: {
          name: "string",
          price: "number",
          quantity: "number"
        },
        description: "Add product to marketplace"
      }
    }
  });
});

// Routes
const weatherRoutes = require('./routes/weather');
const cropRoutes = require('./routes/crops');
const chatbotRoutes = require('./routes/chatbot');
const marketplaceRoutes = require('./routes/marketplace');

app.use('/api/weather', weatherRoutes);
app.use('/api/crops', cropRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api', marketplaceRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(config.PORT, () => {
  console.log(`🌾 GoKisan Backend running on port ${config.PORT}`);
});