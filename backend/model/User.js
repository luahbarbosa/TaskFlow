const mongoose = require("mongoose");
const{Schema} = mongoose;

const SchemaUser = new Schema({
    name: {
        type: String,
        required: true
    },
    idade: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    senha: {
        type: String,
        required: true,
        select: false
    }
},
{timestamps: true});

const User = mongoose.model("User", SchemaUser);

module.exports = {
    User,
    SchemaUser
}