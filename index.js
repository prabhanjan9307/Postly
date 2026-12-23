const express = require("express");
const app = express();
const port = process.env.PORT || 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");
const session = require("express-session");
const bcrypt = require("bcryptjs");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(session({
    secret: "change-this-secret",
    resave: false,
    saveUninitialized: false,
}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// makes `currentUser` available in every view
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    next();
});

function requireLogin(req, res, next) {
    if (!req.session.user) return res.redirect("/login");
    next();
}

let users = [];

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

app.get("/", (req, res) => {
    res.redirect("/posts");
});

// ---------- AUTH ----------
app.get("/signup", (req, res) => {
    res.render("signup.ejs", { error: null });
});

app.post("/signup", async (req, res) => {
    const { username, password } = req.body;
    if (!username?.trim() || !password || password.length < 6) {
        return res.status(400).render("signup.ejs", {
            error: "Username is required and password must be at least 6 characters",
        });
    }
    if (users.find((u) => u.username.toLowerCase() === username.trim().toLowerCase())) {
        return res.status(400).render("signup.ejs", { error: "Username already taken" });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = { id: uuidv4(), username: username.trim(), password: hash };
    users.push(user);
    req.session.user = { id: user.id, username: user.username };
    res.redirect("/posts");
});

app.get("/login", (req, res) => {
    res.render("login.ejs", { error: null });
});

app.post("/login", async (req, res) => {
    const { username, password } = req.body;
    const user = users.find((u) => u.username.toLowerCase() === (username || "").trim().toLowerCase());
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
        return res.status(400).render("login.ejs", { error: "Wrong username or password" });
    }
    req.session.user = { id: user.id, username: user.username };
    res.redirect("/posts");
});

app.post("/logout", (req, res) => {
    req.session.destroy(() => res.redirect("/login"));
});

// ---------- POSTS ----------
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", requireLogin, (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", requireLogin, (req, res) => {
    const { content } = req.body;
    if (!content?.trim()) return res.status(400).send("Content is required");
    posts.push({
        id: uuidv4(),
        userId: req.session.user.id,
        username: req.session.user.username,   // taken from login, not the form
        content: content.trim(),
    });
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    const post = posts.find((p) => p.id === req.params.id);
    if (!post) return res.status(404).send("Post not found");
    res.render("show.ejs", { post });
});

app.get("/posts/:id/edit", requireLogin, (req, res) => {
    const post = posts.find((p) => p.id === req.params.id);
    if (!post) return res.status(404).send("Post not found");
    if (post.userId !== req.session.user.id) return res.status(403).send("Not your post");
    res.render("edit.ejs", { post });
});

app.patch("/posts/:id", requireLogin, (req, res) => {
    const post = posts.find((p) => p.id === req.params.id);
    if (!post) return res.status(404).send("Post not found");
    if (post.userId !== req.session.user.id) return res.status(403).send("Not your post");
    if (!req.body.content?.trim()) return res.status(400).send("Content is required");
    post.content = req.body.content.trim();
    res.redirect("/posts");
});

app.delete("/posts/:id", requireLogin, (req, res) => {
    const post = posts.find((p) => p.id === req.params.id);
    if (!post) return res.status(404).send("Post not found");
    if (post.userId !== req.session.user.id) return res.status(403).send("Not your post");
    posts = posts.filter((p) => p.id !== req.params.id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});