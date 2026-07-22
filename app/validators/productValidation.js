const Joi = require("joi");

const productSchema = Joi.object({

    name:Joi.string()
    .required(),

    categoryId:Joi.string()
    .required(),

    brand:Joi.string()
    .required(),

    price:Joi.number()
    .required(),

    quantity:Joi.number()
    .required(),

    status:Joi.string(),

    description:Joi.string()
    .allow(""),

    image:Joi.any()

});

module.exports = {
    productSchema
};