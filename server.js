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
    const messages = await Message.find().sort({ createdAt: -1 });
    res.render("index", { messages });
})

// API: GET - Fetch all messages in JSON
app.get("/api/messages", async (req, res) => {
    try{
        const messages = await Message.find().sort({ createdAt: -1 });
        res.render("index", { messages });
    }catch(err){
        console.error("Fetch error:", err.message);
        res.render("index", { messages: [] });
    }
});

// API: Post - create a JSON message
app.post("/api/messages", async (req, res) => {
    try{
        const { name, email, message } = req.body;
        const newMsg = new Message({ name, email, message })
        await newMsg.save();
        
        // if from browser form -> res.redirect('/') homepage;
        if(req.headers.accept && req.header.accept.includes("text/html")){
            return res.redirect('/');
        }

        // if from API client -> return JSON response
        res.status(201).json({ success: true, data: newMsg })
    }catch(err){
        res.status(400).json({ success: false, error: err.message });
    }
});

// API Delete - delete a message by ID
app.delete("/api/messages/:id", async (req, res) => {
    try{
        await Message.findByIdAndDelete(req.params.id);
        // if from browser form -> res.redirect('/') homepage;
        if(req.headers.accept && req.header.accept.includes("text/html")){
            return res.redirect('/');
        }
        // if from API client -> return JSON response
        res.json({ success: true, message: "Message deleted successfully" });
    }catch(err){
        res.status(500).json({ success: false, error: err.message });
    }
});

// 404 Handler
app.use((req, res) => {
    res.status(404).send("404 - Routes Not Found");
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
