const mongoose =
require("mongoose");

const ProductSchema =
new mongoose.Schema({

    name:{
        type:String,
        required:true,
        unique:true
    },

    brand:{
        type:String,
        required:true
    },

    categoryId:{
        type:
        mongoose.Schema.Types.ObjectId,

        ref:"Category",

        required:true
    },

    price:{
        type:Number,
        required:true
    },

    quantity:{
        type:Number,
        default:0
    },

    image:{
        type:String,
        default:""
    },

    status:{
        type:Boolean,
        default:true
    }

},{
    timestamps:true
});

module.exports =
mongoose.models.Product ||
mongoose.model(
    "Product",
    ProductSchema
);