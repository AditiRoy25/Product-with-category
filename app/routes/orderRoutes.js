const express =
require("express");

const router =
express.Router();

const auth =
require("../middlewares/authMiddleware");

const role =
require("../middlewares/roleMiddleware");

const OrderController =
require("../controllers/orderController");

router.post(
    "/checkout",
    auth,
    role("USER"),
    OrderController.checkout
);

router.get(
    "/orders",
    auth,
    role("USER"),
    OrderController.myOrders
);
router.get(
    "/list",
    auth,
    role("ADMIN"),
    OrderController.adminOrderList
);
module.exports =
router;