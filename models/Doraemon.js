const mongoose = require("mongoose");

const DoraemonSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    age: {
        type: Number,
    },
    role: {
        type: String,
    },
    description: {
        type: String,
    },
    image: {
        type: String,
    }
});

module.exports = mongoose.model("Doraemon", DoraemonSchema);