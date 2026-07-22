const express = require("express");

const router = express.Router();

const AuthCheck =
require("../middlewares/authMiddleware");

const UserImage =
require("../middlewares/uploadMiddleware");

const role=require("../middlewares/roleMiddleware");

const validate =
require("../middlewares/validationMiddleware");

const {
    updateProfileSchema,
    changePasswordSchema
} =
require("../validators/userValidation");

const AuthController =
require("../controllers/authController");

const ProductController=require("../controllers/productController")

const CartController =
require("../controllers/cartController");

const OrderController =
require("../controllers/orderController");

router.get(
    "/orders",
   AuthCheck,
    role("USER"),
    OrderController.myOrders
);

// router.get(
//     "/orders",
//     (req,res)=>{
//         res.send("Orders Route Working");
//     }
// );

router.get(
    "/cart",
    AuthCheck,
    role("USER"),
    CartController.cartPage
);


// DASHBOARD


router.get(
    "/dashboard",
    AuthCheck,
    AuthController.dashboard
);


// PROFILE


router.get(
    "/profile",
    AuthCheck,
    AuthController.getProfile
);


// UPDATE PROFILE


router.post(
    "/update-profile",

    AuthCheck,

    UserImage.single("image"),

    validate(updateProfileSchema),

    AuthController.updateProfile
);


// CHANGE PASSWORD


router.put(
    "/change-password",

    AuthCheck,

    validate(changePasswordSchema),

    AuthController.changePassword
);


// router.get(
//     "/change-password",
//     AuthCheck,
//     (req,res)=>{
//         res.render(
//             "user/changepassword"
//         );
//     }
   
// );
router.get(
    "/products",
      AuthCheck,
    role("USER"),
    ProductController.userProductList
);

// router.get(
//     "/product/:id",
//      AuthCheck,
//     role("USER"),
//     ProductController.productDetails
// );

router.post(
    "/update-profile",
    (req,res)=>{
        res.send("Route Working");
    }
);
module.exports = router;