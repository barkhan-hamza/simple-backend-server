const aboutController = require("./controllers/aboutController");

const express = require("express");

const app = express();

const port = 3000;

app.use((req, res, next) => {
    if(req.query.key === "123"){
        next();
    } else {
        res.send("Acess denied");
    }
});

app.get("/" , (req, res) => {
    res.send("Hello! My backend server is working.");
});

app.get("/about", aboutController);
app.get("/users/:id", (req, res) => {

});

app.get("/about", (req, res) => {
    res.json({
        message: "This is my backend project."
    });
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

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});

