const mongoose = require("../database/db");

const UserSchema = new mongoose.Schema({

    username:{
        type:String,
        required:true
    },

    password:{
        type:String,
        required:true
    }

});

module.exports = mongoose.model("User",UserSchema);