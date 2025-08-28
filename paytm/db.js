import mongoose from "mongoose";
import { type } from "os";
import { title } from "process";
import { stringify } from "querystring";
import { required } from "zod/mini";
mongoose.connect("mongodb+srv://devanshwalecha954:Dev9540610075@cluster0.lqcny3y.mongodb.net/");
const {Schema , model}= mongoose;
const userSchema=new mongoose.Schema({
    userName:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        minLength:3,
        maxLength:30
    },
    password:{
        type:String,
        required:true,
        minLength:6
    },
      firstName: {
        type: String,
        required: true,
        trim: true,
        maxLength: 50
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        maxLength: 50
    }
})
const accountSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },balance:{
        type:Number,
        required:true
    }
})
const Account=mongoose.model('Account',accountSchema);
const User=mongoose.model('User',userSchema);
module.exports={
    User,
    Account
}