// import the express
const express = require("express");

// create the express app
const app = express();

// middleware to parse the json response
app.use(express.json());

// import the userRoutes
const userRoutes = require("./routes/userRoutes")

app.use("/", userRoutes);

const PORT = 5004;

app.listen(PORT, () => {
    console.log("Server is running at the port number 5004");
    
})