require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override"); //is like a middleware that lets HTML forms pretend to send DELETE and PUT requests
const path = require("path");
const Message = require("./model/message");

// express app initialization
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files from the 'public' directory

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Mongodb Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.log("MongoDB connection error:", err);
    });


// Homepage -> Renders all messages
app.get("/", async (req, res) => {
    const message = await Message.find().sort({ createdAt: -1 });
    res.render("index", { message });
})


// API: Post - create a JSON message


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})



// to parse form data in req.body