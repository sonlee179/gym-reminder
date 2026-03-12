const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/gym_reminder");

const db = mongoose.connection;

db.once("open", () => {
    console.log("MongoDB connected");
});

module.exports = mongoose;