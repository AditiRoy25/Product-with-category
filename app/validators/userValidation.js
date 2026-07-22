const Joi = require("joi");

exports.updateProfileSchema =
Joi.object({

    name:
    Joi.string()
    .min(3)
    .optional(),

    phone:
    Joi.string()
    .min(10)
    .max(15)
    .optional()

});

exports.changePasswordSchema =
Joi.object({

    oldPassword:
    Joi.string()
    .required(),

    newPassword:
    Joi.string()
    .min(6)
    .required()

});