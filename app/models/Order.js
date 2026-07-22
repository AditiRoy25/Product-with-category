const mongoose =
require("mongoose");

const OrderSchema =
new mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    products:[
        {

            productId:{
                type:mongoose.Schema.Types.ObjectId
            },

            productName:String,

            price:Number,

            quantity:Number

        }
    ],

    totalAmount:Number,

    status:{
        type:String,
        default:"PLACED"
    }

},{
    timestamps:true
});

module.exports =
mongoose.model(
    "Order",
    OrderSchema
);