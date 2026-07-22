const Joi = require("joi");

exports.registerSchema =
Joi.object({

    name:
    Joi.string()
    .min(3)
    .required(),

    email:
    Joi.string()
    .email()
    .required(),

    password:
    Joi.string()
    .min(6)
    .required()

});

exports.loginSchema =
Joi.object({

    email:
    Joi.string()
    .email()
    .required(),

    password:
    Joi.string()
    .required()

});

exports.verifySchema =
Joi.object({

    email:
    Joi.string()
    .email()
    .required(),

    otp:
    Joi.string()
    .required()

});

exports.forgotPasswordSchema =
Joi.object({

    email:
    Joi.string()
    .email()
    .required()

});

exports.resetPasswordSchema =
Joi.object({

    password:
    Joi.string()
    .min(6)
    .required()

});