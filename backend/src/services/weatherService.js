const axios = require("axios");

async function getWeather(lat, lon, date) {
  try {
    const response = await axios.get("https://api.open-meteo.com/v1/forecast", {
      params: {
        latitude: lat,
        longitude: lon,
        hourly: "precipitation",
        start: `${date}T00:00:00Z`,
        end: `${date}T23:59:00Z`,
        timezone: "America/Sao_Paulo"
      }
    });

    return response.data;
  } catch (err) {
    console.error("Erro ao consultar clima:", err.message);
    return null;
  }
}

module.exports = { getWeather };
