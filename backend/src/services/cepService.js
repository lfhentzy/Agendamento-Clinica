const axios = require("axios")

async function fetchCep(cep) {
  const res = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)
  if (res.data.erro) return null

  const { localidade, uf, logradouro, bairro } = res.data

  // Consulta coordenadas aproximadas pelo nome da cidade
  let lat = null, lon = null
  try {
    const geo = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: { q: `${localidade}, ${uf}`, format: "json", limit: 1 }
    })
    if (geo.data.length > 0) {
      lat = parseFloat(geo.data[0].lat)
      lon = parseFloat(geo.data[0].lon)
    }
  } catch (e) {
    console.warn("Falha ao buscar coordenadas:", e.message)
  }

  return { city: localidade, state: uf, street: logradouro, neighborhood: bairro, lat, lon }
}

module.exports = { fetchCep }
