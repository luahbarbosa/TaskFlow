const mongoose = require("mongoose");
const{Schema} = mongoose;

const SchemaUser = new Schema({
    name: {
        type: String,
        require: true
    },
    idade: {
        type: Number,
        require: true
    }
},
{timestamps: true});

const User = mongoose.model("User", SchemaUser);

module.exports = {
    User,
    SchemaUser
}