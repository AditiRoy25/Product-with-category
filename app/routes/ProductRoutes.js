const express =
require("express");

const router =
express.Router();

const auth =
require(
"../middlewares/authMiddleware"
);

const role =
require(
"../middlewares/roleMiddleware"
);

const validate =
require(
"../middlewares/validationMiddleware"
);

const UserImage=require("../middlewares/uploadMiddleware")
const {
    productSchema
} =
require(
"../validators/productValidation"
);

const controller =
require(
"../controllers/productController"
);

router.post(
    "/add",
    auth,
    role("ADMIN"),
    UserImage.single("image"),
    validate(productSchema),
    controller.addProduct
);
router.get(
    "/list",
    auth,
    role("ADMIN"),
    controller.adminProductList
);

router.get(
    "/add",
    auth,
    role("ADMIN"),
controller.addProductPage
);


router.post(

    "/update/:id",

    auth,

    role("ADMIN"),

    validate(productSchema),

    controller.updateProduct
);

module.exports =
router;