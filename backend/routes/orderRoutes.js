const express = require("express");
const router = express.Router();
const Order = require("../models/OrderModel.js");

// Create Order
router.post("/add", async (req, res) => {
  try {
    const newOrder = new Order(req.body);

    await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder
    });

  } catch (error) {
    res.status(500).json({
      message: "Order creation failed",
      error: error.message
    });
  }
});

// Get All Orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({
      message: "Orders fetching failed",
      error: error.message
    });
  }
});

module.exports = router;