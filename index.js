const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");          // CHANGED: removed the stray uuidv4(); line
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id: uuidv4(),
        userId: null,
        username: "rahul_dev",
        content: "What is the best way to learn JavaScript as a complete beginner?",
    },
    {
        id: uuidv4(),
        userId: null,
        username: "priya_codes",
        content: "Build small projects early. A to-do app teaches more than ten hours of tutorials.",
    },
    {
        id: uuidv4(),
        userId: null,
        username: "arjun_writes",
        content: "Why does my Express server say 'Cannot GET /' even though it's running?",
    },
    {
        id: uuidv4(),
        userId: null,
        username: "sneha_tech",
        content: "You haven't defined a route for '/'. Add app.get('/', ...) or redirect it to /posts.",
    },
    {
        id: uuidv4(),
        userId: null,
        username: "admin",
        content: "Welcome to Quora Post! Sign up, share your thoughts and ask questions.",
    },
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let { username, content } = req.body;                // CHANGED
    if (!username?.trim() || !content?.trim()) {         // CHANGED: validation
        return res.status(400).send("Username and content are required");
    }
    posts.push({ id: uuidv4(), username: username.trim(), content: content.trim() });
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    if (!post) return res.status(404).send("Post not found");   // CHANGED: 404 check
    res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;                   // CHANGED
    let post = posts.find((p) => id === p.id);
    if (!post) return res.status(404).send("Post not found");   // CHANGED: 404 check
    if (!newContent?.trim()) return res.status(400).send("Content is required");  // CHANGED
    post.content = newContent.trim();                    // CHANGED
    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    if (!post) return res.status(404).send("Post not found");   // CHANGED: 404 check
    res.render("edit.ejs", { post });                    // CHANGED: edits.ejs -> edit.ejs
});

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);   // CHANGED
});