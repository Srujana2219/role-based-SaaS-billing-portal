const express = require("express");

const Plan = require("../models/Plan");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, async (req, res) => {
  const plans = await Plan.find();

  res.json(plans);
});

router.post(
  "/",
  protect,
  authorize("admin"),
  async (req, res) => {
    const plan = await Plan.create(req.body);

    res.status(201).json(plan);
  }
);

module.exports = router;