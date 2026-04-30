const mapService = require("../utils/mapService")
const calculateETA = require("../utils/etaCalculator")

exports.createOrder = async (req, res) => {
  try {
    const { items, address } = req.body

    const pickup = "Gudivada"   // fixed warehouse
    const delivery = address

    const route = await mapService(pickup, delivery)

    const eta = calculateETA(route.distance, 1)

    res.json({
      success: true,
      routeCoordinates: route.routeCoordinates,
      eta
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}