const recommendCrops = (req, res) => {
  try {
    const { temperature, rainfall, soilType } = req.body;

    // Validate input
    if (temperature === undefined || rainfall === undefined) {
      return res.status(400).json({ error: 'Temperature and rainfall are required' });
    }

    let crops = [];

    // Crop recommendation logic
    if (rainfall > 200 && temperature > 25) {
      crops = ['Rice', 'Sugarcane', 'Cotton'];
    } else if (rainfall > 100) {
      crops = ['Maize', 'Millets'];
    } else if (temperature < 20) {
      crops = ['Wheat', 'Barley'];
    } else {
      crops = ['General crops - please provide more specific conditions'];
    }

    res.json({ recommendedCrops: crops });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { recommendCrops };