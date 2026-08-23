const express = require("express");

//Initialize the Express Application
const app = express();

//Define the port we want our server to listen on
const PORT = 5000;

//Middleware : Allows express to automatically parse incoming JSON payloads in req.body
app.use(express.json());

//Custom logging Middleware: Logs the HTTP method and URL of each incoming request
app.use((req, res, next) => {
    const method = req.method;
    const url = req.url;

    //Format the time as requested
    const time = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    //Log to the server console
    console.log(`[${method}] ${url} - ${time}`);

    //Call next() to pass control to the next funtion
    next();
});

//Mock Database : Act as our temporary database for the blog posts
let blogPosts = [];

//Rest endpoints for blog resources

//Root welcome route
app.get('/', (req, res) => {
    res.status(200).json({message: "Welcome to The Data Hub API!",
    routes: "/posts, /posts/:id, /login"
    })
})
//1. Get all posts
app.get('/posts', (req, res) => {
    //Serve the entire in-memory array
    res.status(200).json({
        message: "Posts retrieved successfully",
        posts: blogPosts
    });
});

//2. Get a single post by ID
app.get('/posts/:id', (req, res) => {
    res.status(200).json({message: `Get /posts/${req.params.id}- Route active: Fetching single post`});
});

//3. POST a new post
app.post('/posts', (req, res) => {
//Extract the payload sent by the client
    const {title, content, author} = req.body;

    //Create a new object to represent our blog post
    //we use Date.now() to generate a quick, unique ID since we don't have a real database
    const newPost = {
        id: Date.now().toString(),
        title: title,
        content: content,
        author: author
    };

    //save the new post to out in-memory database
    blogPosts.push(newPost);

    //Send a  201 Created status code and return the new post
    res.status(201).json({
        message: "Post created successfully",
        post: newPost
    });
});

//4. PUT (update) a post by ID
app.put('/posts/:id', (req, res) => {
    res.status(200).json({message: `PUT /posts/${req.params.id} - Route active: Updating post`});
});

//5. DELETE a post by ID
app.delete('/posts/:id', (req, res) => {
    //Extract the ID from the request parameters
    const postId = req.params.id;

    //Filter the array to keep only the posts that do not match the ID we want to delete
    //Since blogPosts was declared with 'let', we can safely reassign it
    blogPosts = blogPosts.filter(post => post.id !== postId);

    //send a 200 OK status code indicating successful deletion
    res.status(200).json({
        message: `Post with ID ${postId} deleted successfully`,
        posts: blogPosts
    });
});

//Authentication endpoint
app.post('/login', (req, res) => {
    //Extract the credentials from the request body
    const {username, password} = req.body || {};

    //Basic validation to ensure the user actually sent credentials
    if (!username || !password){
        return res.status(400).json({
            error: "Username and password are required"
        });
    }

    //A mock json web token string that looks like a real JWT (Header.Payload.Signature)
    const mockJwtToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockPayload.signature12345";

    //send a 200 OK response with the mock JWT token
    res.status(200).json({
        message: "Login Successful",
        token: mockJwtToken
    });
});

//Binding the server to the port
app.listen(PORT, () => {
    console.log(`Server is successfully running on port ${PORT}`);
});