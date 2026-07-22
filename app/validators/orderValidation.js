const Joi = require("joi");

exports.purchaseSchema = Joi.object({

    productId: Joi.string()
        .required(),

    qty: Joi.number()
        .integer()
        .min(1)
        .required()

});