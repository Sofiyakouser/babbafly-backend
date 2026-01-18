const Listing = require("../models/Listing");

/* ===============================
   CREATE LISTING
=============================== */
const createListing = async (req, res) => {
  try {
    const { title, description, price, location, userId } = req.body;

    if (!title || !price || !location || !userId) {
      return res.status(400).json({
        message: "Title, price, location and userId are required",
      });
    }

    const listing = await Listing.create({
      title,
      description,
      price,
      location,
      user: userId,
    });

    res.status(201).json({
      message: "Listing created successfully",
      listing,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ===============================
   GET ALL LISTINGS
   (with FILTERING & SORTING)
=============================== */
const getAllListings = async (req, res) => {
  try {
    const { price, location, sort } = req.query;
    let filter = {};

    // 🔹 Filter by price (example: 1000-5000)
    if (price) {
      const [min, max] = price.split("-");
      filter.price = {
        $gte: Number(min),
        $lte: Number(max),
      };
    }

    // 🔹 Filter by location
    if (location) {
      filter.location = location;
    }

    let query = Listing.find(filter).populate("user", "name email");

    // 🔹 Sorting options
    if (sort === "latest") {
      query = query.sort({ createdAt: -1 });
    } else if (sort === "price_low") {
      query = query.sort({ price: 1 });
    } else if (sort === "price_high") {
      query = query.sort({ price: -1 });
    }

    const listings = await query;
    res.status(200).json(listings);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ===============================
   GET SINGLE LISTING
=============================== */
const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate("user", "name email");

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ===============================
   UPDATE LISTING
=============================== */
const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    res.status(200).json({
      message: "Listing updated successfully",
      listing,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ===============================
   DELETE LISTING
=============================== */
const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findByIdAndDelete(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    res.status(200).json({
      message: "Listing deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ===============================
   EXPORTS
=============================== */
module.exports = {
  createListing,
  getAllListings,
  getListingById,
  updateListing,
  deleteListing,
};
