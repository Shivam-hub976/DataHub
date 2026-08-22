const express = require("express");

//Initialize the Express Application
const app = express();

//Define the port we want our server to listen on
const PORT = 5000;

//Middleware : Allows express to automatically parse incoming JSON payloads in req.body
app.use(express.json());

//Mock Database : Act as our temporary database for the blog posts
let blogPosts = [];


//Rest endpoints for blog resources

//1. Get all posts
app.get('/posts', (req, res) => {
    res.status(200).json({message: "Get /posts - Route active: Fetching all posts"})
})

//2. Get a single post by ID
app.get('/posts/:id', (req, res) => {
    res.status(200).json({message: `Get /posts/${req.params.id}- Route active: Fetching single post`})
})

//3. POST
app.post('/posts', (req, res) => {
    res.status(201).json({message: "POST /posts - Route active: Creating a new post"})
})

//4. PUT (update) a post by ID
app.put('/posts/:id', (req, res) => {
    res.status(200).json({message: `PUT /posts/${req.params.id} - Route active: Updating post`})
})

//5. DELETE a post by ID
app.delete('/posts/:id', (req, res) => {
    res.status(200).json({message: `DELETE /posts/${req.params.id} - Route active: Deleting post`})
})


//Binding the server to the port
app.listen(PORT, () => {
    console.log(`Server is successfully running on port ${PORT}`);
})