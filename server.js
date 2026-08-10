const aboutController = require("./controllers/aboutController");

const express = require("express");

const app = express();

const port = 3000;

const API_KEY = process.env.API_KEY || "123";

app.get("/", (req, res) => {
    res.send("Hello! My Baackend server is working.");
});

app.use((req, res, next) => {
    if(req.query.key !== API_KEY){
        return res.status(401).json({ error: "Access denied" });
    } 
    next();
});

app.get("/" , (req, res) => {
    res.send("Hello! My backend server is working.");
});

app.get("/about", aboutController);

app.get("/users", (req, res) => {
    res.json({ userId: req.params.id })
});

app.get("/users/:id", (req, res) => {
    res.json({
        userId: req.params.id
    });
});

app.get("/users", (req, res) => {
    res.json({
        name: req.query.name
    });
});

app.use((req, res) => {
    res.status(404).json({ error: "Not found", path: req.originalUrl });
});

app.listen(port, () => {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
});
