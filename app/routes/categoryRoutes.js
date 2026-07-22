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
    categorySchema
} =
require(
"../validators/categoryValidation"
);

const controller =
require(
"../controllers/categoryController"
);

router.get(
    "/add",
    auth,
    role("ADMIN"),
    (req,res)=>{
         console.log("ADD CATEGORY PAGE OPEN");

        res.render(
            "admin/category/add",
            {
                user:req.session.user
            }
        );
    }
);

router.post(
    "/add",
    auth,
    role("ADMIN"),
    UserImage.single("image"),
    validate(categorySchema),
    controller.addCategory
);

router.get(
    "/list",
    auth,
    role("ADMIN"),
    controller.categoryList
);

router.get(
    "/view/:id",
    auth,
    role("ADMIN"),
    controller.viewCategory
);

router.get(
    "/edit/:id",
    auth,
    role("ADMIN"),
    controller.editCategory
);

router.post(
    "/update/:id",
    auth,
    role("ADMIN"),
    UserImage.single("image"),
    validate(categorySchema),
    controller.updateCategory
);

router.get(
    "/delete/:id",
    auth,
    role("ADMIN"),
    controller.deleteCategory
);
module.exports =
router;