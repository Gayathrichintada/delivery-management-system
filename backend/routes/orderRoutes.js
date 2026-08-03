const express = require("express")
const router = express.Router()
const { protect } = require("../middleware/authMiddleware");

const Order = require("../models/order")
const { createOrder } = require("../controllers/orderController")

// ✅ CREATE ORDER
router.post("/create", protect, createOrder);


// ✅ GET ALL ORDERS (ADMIN)
router.get("/all", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders" })
  }
})


// ✅ UPDATE ORDER STATUS → Delivered
router.put("/:id", async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: "Delivered" },
      { new: true }
    )

    res.json(updatedOrder)
  } catch (err) {
    res.status(500).json({ message: "Error updating order" })
  }
})

module.exports = router