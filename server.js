const express = require("express");

//Initialize the Express Application
const app = express();

//Define the port we want our server to listen on
const PORT = 5000;

//Binding the server to the port
app.listen(PORT, () => {
    console.log(`Server is successfully running on port ${PORT}`);
})