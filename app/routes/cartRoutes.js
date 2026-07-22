const express =
require("express");

const router =
express.Router();

const auth =
require("../middlewares/authMiddleware");

const role =
require("../middlewares/roleMiddleware");

const controller =
require("../controllers/cartController");

router.post(
"/add/:id",
auth,
role("USER"),
controller.addToCart
);

module.exports =
router;