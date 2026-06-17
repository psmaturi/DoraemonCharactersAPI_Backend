const express = require('express');
const app = express();

const connectdb = require('./config/db');
const doraemonRoute = require("./router/doraemonRoute");
const authroute = require('./router/authRouter');

// middleware
app.use(express.json());

connectdb();

app.use("/api/v1", doraemonRoute);
app.use("/auth", authroute);

app.get("/", (req, res) => {
    res.send("Doraemon Character API is working");
});

app.listen(3002, () => {
    console.log("server started");
});