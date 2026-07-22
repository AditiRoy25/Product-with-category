const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        unique:true,
        required:true
    },

    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:["ADMIN","USER"],
        default:"USER"
    },

    phone:String,

    image:String,

    public_id:String,

    isVerified:{
        type:Boolean,
        default:false
    },

    resetPasswordToken:String,

    resetPasswordExpire:Date

},{
    timestamps:true
});

module.exports =
mongoose.models.User ||
mongoose.model(
    "User",
    userSchema
);