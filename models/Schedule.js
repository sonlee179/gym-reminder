const mongoose = require("../database/db");

const ScheduleSchema = new mongoose.Schema({

    exercise:String,

    image:String,

    time:Date,

    status:{
        type:String,
        default:"Chưa tập"
    }

});

module.exports = mongoose.model("Schedule",ScheduleSchema);