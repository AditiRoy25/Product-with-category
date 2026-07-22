const Joi = require("joi");

exports.categorySchema = Joi.object({

    name: Joi.string()
        .trim()
        .min(3)
        .max(50)
        .required()

});