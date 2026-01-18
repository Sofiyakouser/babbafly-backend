const Order = require("../models/Order");

// PLACE ORDER
const createOrder = async (req, res) => {
  try {
    const { userId, listingId, amount } = req.body;

    if (!userId || !listingId || !amount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const order = await Order.create({
      userId,
      listingId,
      amount,
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ORDERS BY USER
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .populate("listingId");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE ORDER
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("listingId");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
};
