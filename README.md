# Postly

A post-sharing web app built with Node.js, Express and EJS. Users can sign up, log in, and create, view, edit and delete their own posts.

**Live demo:** _add your Render link here_

> The demo stores data in memory, so accounts and posts reset whenever the server restarts or wakes up from sleep.

## Features

- Sign up and log in with a username and password
- Passwords are hashed with bcrypt and never stored as plain text
- Session-based login that stays active while you browse
- Create, view, edit and delete posts
- Only the author can edit or delete their own posts
- Edit and Delete buttons are shown only on your own posts
- Validation for empty fields and duplicate usernames
- 404 page for posts that do not exist
- Responsive design that works on mobile

## Tech Stack

- **Node.js** and **Express** for the server and routing
- **EJS** for the HTML templates
- **express-session** for login sessions
- **bcryptjs** for password hashing
- **method-override** to use PATCH and DELETE from HTML forms
- **uuid** to give users and posts unique IDs
- Plain **CSS** for styling

## Routes

### Authentication

| Method | URL | What it does |
|--------|-----|--------------|
| GET | `/signup` | Show the signup form |
| POST | `/signup` | Create an account and log in |
| GET | `/login` | Show the login form |
| POST | `/login` | Log in |
| POST | `/logout` | Log out |

### Posts

| Method | URL | Login needed | What it does |
|--------|-----|--------------|--------------|
| GET | `/posts` | No | Show all posts |
| GET | `/posts/new` | Yes | Show the form to create a post |
| POST | `/posts` | Yes | Create a new post |
| GET | `/posts/:id` | No | Show one post |
| GET | `/posts/:id/edit` | Yes, owner only | Show the form to edit a post |
| PATCH | `/posts/:id` | Yes, owner only | Update a post |
| DELETE | `/posts/:id` | Yes, owner only | Delete a post |

## Project Structure

```
.
├── index.js              # Express server, routes and login logic
├── package.json
├── public/
│   └── style.css         # Styles
└── views/
    ├── partials/
    │   └── navbar.ejs    # Navigation bar shared by all pages
    ├── index.ejs         # All posts
    ├── new.ejs           # Create post form
    ├── show.ejs          # Single post
    ├── edit.ejs          # Edit post form
    ├── signup.ejs        # Signup form
    └── login.ejs         # Login form
```

## Deploy

Deployed on Render:- https://postly-17gn.onrender.com

## Run Locally

1. Clone the repository

   ```
   git clone https://github.com/prabhanjan9307/Postly.git
   cd Postly
   ```

2. Install the dependencies

   ```
   npm install
   ```

3. Start the server

   ```
   npm start
   ```

4. Open http://localhost:8080/posts in your browser

## Environment Variables

| Variable | Purpose | Default |
|----------|---------|---------|
| `PORT` | Port the server listens on | `8080` |
| `SESSION_SECRET` | Secret used to sign the session cookie | a development value |
| `NODE_ENV` | Set to `production` when deployed | not set |

Set `SESSION_SECRET` to a long random value when you deploy.

## How Login Works

1. On signup, the password is hashed with bcrypt and saved with the username.
2. On login, the typed password is compared with the stored hash.
3. If it matches, the user's `id` and `username` are saved in the session, and the browser receives a session cookie.
4. Each later request sends that cookie, so the server knows who the user is.
5. Logging out destroys the session.

## Limitations

- Users, posts and sessions are stored in memory (JavaScript arrays), so they are lost when the server restarts.
- There is no password reset or profile page yet.

## Author

Made by Prabhanjan.
