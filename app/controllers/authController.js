const User = require("../models/User");
const OTPModel = require("../models/OTP");

const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const fs = require("fs");
const Category = require("../models/Category");
const Product = require("../models/Product");
const cloudinary =
require("../config/cloudinary");

const {
    sendOTPEmail,
    sendResetPasswordEmail
} = require("../utils/sendMail");

class AuthController {

   
    // REGISTER PAGES
    

    userRegisterPage(req, res) {
        res.render("auth/user-register");
    }

    adminRegisterPage(req, res) {
        res.render("auth/admin-register");
    }

    
    // USER REGISTER
  
    async userRegister(req, res) {

        try {

            const {
                name,
                email,
                password
            } = req.body;

            const existingUser =
            await User.findOne({ email });

            if (existingUser) {

                return res.render(
                    "auth/user-register",
                    {
                        error:
                        "Email already exists"
                    }
                );
            }

            const hashPassword =
            await bcrypt.hash(
                password,
                10
            );

            let image = "";
            let public_id = "";

            if (req.file) {

                const result =
                await cloudinary.uploader.upload(
                    req.file.path,
                    {
                        folder: "users"
                    }
                );

                image =
                result.secure_url;

                public_id =
                result.public_id;

                if (
                    fs.existsSync(
                        req.file.path
                    )
                ) {
                    fs.unlinkSync(
                        req.file.path
                    );
                }
            }

            const user =
            await User.create({

                name,

                email,

                password:
                hashPassword,

                image,

                public_id,

                role: "USER"

            });

            await sendOTPEmail(user);

            res.redirect(
                "/auth/verify"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    
    // ADMIN REGISTER
    

    async adminRegister(req, res) {

        try {

            const {
                name,
                email,
                password
            } = req.body;

            const existingUser =
            await User.findOne({ email });

            if (existingUser) {

                return res.render(
                    "auth/admin-register",
                    {
                        error:
                        "Email already exists"
                    }
                );
            }

            const hashPassword =
            await bcrypt.hash(
                password,
                10
            );

            let image = "";
            let public_id = "";

            if (req.file) {

                const result =
                await cloudinary.uploader.upload(
                    req.file.path,
                    {
                        folder: "admins"
                    }
                );

                image =
                result.secure_url;

                public_id =
                result.public_id;

                if (
                    fs.existsSync(
                        req.file.path
                    )
                ) {
                    fs.unlinkSync(
                        req.file.path
                    );
                }
            }

            const user =
            await User.create({

                name,

                email,

                password:
                hashPassword,

                image,

                public_id,

                role: "ADMIN"

            });

            await sendOTPEmail(user);

            res.redirect(
                "/auth/verify"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    
    // LOGIN PAGE
  

    loginPage(req, res) {

        res.render(
            "auth/login"
        );
    }

    // ======================
    // LOGIN
    // ======================

    async login(req, res) {

        try {

            const {
                email,
                password
            } = req.body;

            const user =
            await User.findOne({
                email
            });

            if (!user) {

                return res.render(
                    "auth/login",
                    {
                        error:
                        "User not found"
                    }
                );
            }

            if (
                !user.isVerified
            ) {

                return res.render(
                    "auth/login",
                    {
                        error:
                        "Please verify OTP"
                    }
                );
            }

            const match =
            await bcrypt.compare(
                password,
                user.password
            );

            if (!match) {

                return res.render(
                    "auth/login",
                    {
                        error:
                        "Invalid Password"
                    }
                );
            }

            req.session.user = {

                id: user._id,

                name: user.name,

                email: user.email,

                role: user.role

            };

            if (
                user.role ===
                "ADMIN"
            ) {

                return res.redirect(
                    "/admin/dashboard"
                );
            }

            res.redirect(
                "/user/dashboard"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    
    // VERIFY PAGE
    

    verifyPage(req, res) {

        res.render(
            "auth/verify"
        );
    }

    
    // VERIFY OTP
    

    async verifyOTP(req, res) {

        try {

            const {
                email,
                otp
            } = req.body;

            const user =
            await User.findOne({
                email
            });

            if (!user) {

                return res.send(
                    "User not found"
                );
            }

            const otpData =
            await OTPModel.findOne({

                userId:
                user._id,

                otp

            });

            if (!otpData) {

                return res.send(
                    "Invalid OTP"
                );
            }

            user.isVerified =
            true;

            await user.save();

            await OTPModel.deleteMany({

                userId:
                user._id

            });

            res.redirect(
                "/auth/login"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }
    // RESEND OTP
    

    async resendOTP(req, res) {

        try {

            const user =
            await User.findOne({
                email:
                req.body.email
            });

            if (!user) {

                return res.send(
                    "User not found"
                );
            }

            await OTPModel.deleteMany({

                userId:
                user._id

            });

            await sendOTPEmail(
                user
            );

            res.send(
                "OTP Sent Successfully"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    
    // FORGOT PASSWORD PAGE
    
    forgotPasswordPage(
        req,
        res
    ) {

        res.render(
            "auth/forgot-password"
        );
    }

    
    // FORGOT PASSWORD
    

    async forgotPassword(
        req,
        res
    ) {

        try {

            const user =
            await User.findOne({

                email:
                req.body.email

            });

            if (!user) {

                return res.send(
                    "User not found"
                );
            }

            const token =
            crypto
            .randomBytes(32)
            .toString("hex");

            user.resetPasswordToken =
            token;

            user.resetPasswordExpire =
            Date.now() +
            15 * 60 * 1000;

            await user.save();

            await sendResetPasswordEmail(

                user,

                `http://localhost:3000/auth/reset-password/${token}`

            );

            res.send(
                "Reset Link Sent"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    
    // RESET PASSWORD PAGE
    

    resetPasswordPage(
        req,
        res
    ) {

        res.render(
            "auth/reset-password",
            {
                token:
                req.params.token
            }
        );
    }


    // RESET PASSWORD
    

    async resetPassword(
        req,
        res
    ) {

        try {

            const user =
            await User.findOne({

                resetPasswordToken:
                req.params.token,

                resetPasswordExpire: {
                    $gt: Date.now()
                }

            });

            if (!user) {

                return res.send(
                    "Invalid Token"
                );
            }

            user.password =
            await bcrypt.hash(
                req.body.password,
                10
            );

            user.resetPasswordToken =
            "";

            user.resetPasswordExpire =
            undefined;

            await user.save();

            res.redirect(
                "/auth/login"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    // USER DASHBOARD
    

    async dashboard(req,res){

    res.render(
        "user/dashboard",
        {
            user:req.session.user,
            products:[]
        }
        
    );

    console.log(
    "Logged User:",
    req.session.user
);
}

    
    // ADMIN DASHBOARD


    async adminDashboard(req,res){

        try{

            const totalCategories =
            await Category.countDocuments({
                status:true
            });

            const totalProducts =
            await Product.countDocuments({
                status:true
            });

            console.log("Categories:", totalCategories);
            console.log("Products:", totalProducts);

            res.render(
                "admin/dashboard",
                {
                    user:req.session.user,
                    totalCategories,
                    totalProducts
                }
            );

        }catch(error){

            console.log(error);

            res.send(error.message);
        }
    }


    // PROFILE
    

    async getProfile(
        req,
        res
    ) {

        const user =
        await User.findById(
            req.session.user.id
        );

        res.render(
            "user/profile",
            {
                user
            }
        );
    }

    
    // UPDATE PROFILE
    

  async updateProfile(req,res){

    try{

        const user =
        await User.findById(
            req.session.user.id
        );

        user.name =
        req.body.name;

        user.phone =
        req.body.phone;

        if(req.file){

            user.image =
            req.file.path; // Cloudinary URL

        }

        await user.save();

        req.session.user.name =
        user.name;

        res.redirect(
            "/user/profile"
        );

    }catch(error){

        console.log(error);

        res.send(error.message);
    }
}
    
    // CHANGE PASSWORD
  

    async changePassword(
        req,
        res
    ) {

        try {

            const {
                oldPassword,
                newPassword
            } = req.body;

            const user =
            await User.findById(
                req.session.user.id
            );

            const match =
            await bcrypt.compare(
                oldPassword,
                user.password
            );

            if (!match) {

                return res.send(
                    "Old Password Incorrect"
                );
            }

            user.password =
            await bcrypt.hash(
                newPassword,
                10
            );

            await user.save();

            res.redirect(
                "/user/profile"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    
    // LOGOUT
    

    logout(req, res) {

        req.session.destroy();

        res.redirect(
            "/auth/login"
        );
    }

}

module.exports =
new AuthController();