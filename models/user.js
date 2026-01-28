// const { string, required } = require("joi");
const mongoose= require("mongoose");
const Schema=mongoose.Schema;

const passportLocalMongoose = require("passport-local-mongoose").default;



const userSchema= new Schema({
    email: {
        type: String,
        required: true
    },
});
 

// console.log(passportLocalMongoose);
userSchema.plugin(passportLocalMongoose);// this creates itself username and hash password with salting 
module.exports= mongoose.model("User",userSchema);
