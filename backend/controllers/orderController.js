const mapService = require("../utils/mapService")
const calculateETA = require("../utils/etaCalculator")
const Order = require("../models/order");

exports.createOrder = async (req, res) => {
  try {
    const {
      customerName,
      pickupAddress,
      deliveryAddress,
      items,
    } = req.body;

    const pickup = "Gudivada";
    const delivery = deliveryAddress;

    const route = await mapService(pickup, delivery);

    const eta = calculateETA(route.distance, 1);

    const order = await Order.create({
      user: req.user._id,
      customerName,
      pickupAddress,
      deliveryAddress,
      items,
      distance: route.distance,
      eta,
    });

    res.json({
      success: true,
      order,
      routeCoordinates: route.routeCoordinates,
      eta,
    });
  } catch (err) {
    console.error(err);   
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};