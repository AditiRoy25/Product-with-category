const express = require("express");

const router = express.Router();

const AuthController =
require("../controllers/authController");

const UserImage =
require("../middlewares/uploadMiddleware");

const validate =
require("../middlewares/validationMiddleware");

const {
    registerSchema,
    loginSchema,
    verifySchema,
    forgotPasswordSchema,
    resetPasswordSchema
} =
require("../validators/authValidation");


// REGISTER


router.get(
    "/user-register",
    AuthController.userRegisterPage
);

router.post(
    "/user-register",
    UserImage.single("image"),
    validate(registerSchema),
    AuthController.userRegister
);


// ADMIN REGISTER

router.get(
    "/admin-register",
    AuthController.adminRegisterPage
);

router.post(
    "/admin-register",
    UserImage.single("image"),
    validate(registerSchema),
    AuthController.adminRegister
);


// LOGIN


router.get(
    "/login",
    AuthController.loginPage
);

router.post(
    "/login",
    validate(loginSchema),
    AuthController.login
);


// OTP


router.get(
    "/verify",
    AuthController.verifyPage
);

router.post(
    "/verify",
    validate(verifySchema),
    AuthController.verifyOTP
);

router.post(
    "/resend-otp",
    AuthController.resendOTP
);


// FORGOT PASSWORD


router.get(
    "/forgot-password",
    AuthController.forgotPasswordPage
);

router.post(
    "/forgot-password",
    validate(forgotPasswordSchema),
    AuthController.forgotPassword
);


// RESET PASSWORD


router.get(
    "/reset-password/:token",
    AuthController.resetPasswordPage
);

router.post(
    "/reset-password/:token",
    validate(resetPasswordSchema),
    AuthController.resetPassword
);


// LOGOUT

router.get(
    "/logout",
    AuthController.logout
);

module.exports = router;