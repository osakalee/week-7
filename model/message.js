const mongoose = require('mongoose');

// Define the Message schema
const messageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    message: {
        type: String,
        required: true,
        trim: true,
        minlength: 10
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Create the model from the schema
const Message = mongoose.model('Message', messageSchema);
module.exports = Message;

