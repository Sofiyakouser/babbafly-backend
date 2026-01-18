const express = require("express");
const router = express.Router();

const {
  createListing,
  getAllListings,
  getListingById,
  updateListing,
  deleteListing,
} = require("../controllers/ListingController");

// ===============================
// CREATE A LISTING
// POST /api/listings
// ===============================
router.post("/", createListing);

// ===============================
// GET ALL LISTINGS
// GET /api/listings
// ===============================
router.get("/", getAllListings);

// ===============================
// GET SINGLE LISTING
// GET /api/listings/:id
// ===============================
router.get("/:id", getListingById);

// ===============================
// UPDATE LISTING
// PUT /api/listings/:id
// ===============================
router.put("/:id", updateListing);

// ===============================
// DELETE LISTING
// DELETE /api/listings/:id
// ===============================
router.delete("/:id", deleteListing);

module.exports = router;
