const express = require("express");

const router = express.Router();

const AuthCheck =
require("../middlewares/authMiddleware");

const RoleCheck =
require("../middlewares/roleMiddleware");

const AuthController =
require("../controllers/authController");


// ADMIN DASHBOARD


router.get(

    "/dashboard",

    AuthCheck,

    RoleCheck("ADMIN"),

    AuthController.adminDashboard

);

module.exports = router;