const mongoose =
require("mongoose");

const CategorySchema =
new mongoose.Schema({

    name:{
        type:String,
        required:true,
        unique:true
    },

    image:{
        type:String,
        default:""
    },

    totalProducts:{
        type:Number,
        default:0
    },

    status:{
        type:Boolean,
        default:true
    }

},{
    timestamps:true
});

module.exports =
mongoose.models.Category ||
mongoose.model(
    "Category",
    CategorySchema
);