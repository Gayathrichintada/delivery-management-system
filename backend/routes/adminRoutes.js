const express = require("express")
const router = express.Router()
const Order = require("../models/order")

router.get("/analytics", async (req, res) => {

  const orders = await Order.find()

  res.json({
    totalOrders: orders.length,
    delivered: orders.filter(o => o.status === "Delivered").length,
    pending: orders.filter(o => o.status !== "Delivered").length
  })
})

module.exports = router