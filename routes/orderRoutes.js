const express = require("express");
const router = express.Router();

const {
  createOrder,
  getUserOrders,
  getOrderById,
} = require("../controllers/orderController");

// Place order
router.post("/", createOrder);

// Get all orders of a user
router.get("/user/:userId", getUserOrders);

// Get single order
router.get("/:id", getOrderById);

module.exports = router;
