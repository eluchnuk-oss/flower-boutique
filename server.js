const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();

const port = 8080;

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/gallery", (req, res) => {
    res.render("gallery");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

app.post("/submit-form", (req, res) => {

    console.log(req.body);

    res.send("Thank you for contacting Blossom Boutique!");

});

app.use((req, res) => {

    res.status(404);

    res.render("error");

});

app.listen(port, () => {

    console.log(`Server running on port ${port}`);
});