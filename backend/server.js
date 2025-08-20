import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();

app.use(cors());
app.use(
  bodyParser.json({
    type(req) {
      return true;
    },
  })
);
app.use(function (req, res, next) {
  res.setHeader("Content-Type", "application/json");
  next();
});

let posts = [];
let nextId = 1;

app.get("/posts", (req, res) => {
  res.send(JSON.stringify(posts));
});

app.get("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((o) => o.id === postId);
  res.send(JSON.stringify({ post }));
});

app.post("/posts", (req, res) => {
  const post = {
    ...req.body,
    id: nextId++,
    created: Date.now(),
    likes: 0,
    liked: false,
    comments: []
  };
  posts.push(post);
  res.status(204).end();
});

app.put("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  posts = posts.map((o) => {
    if (o.id === postId) {
      return {
        ...o,
        ...req.body,
        id: o.id,
        likes: o.likes,
        comments: o.comments
      };
    }
    return o;
  });
  res.status(204).end();
});

app.delete("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const index = posts.findIndex((o) => o.id === postId);
  if (index !== -1) {
    posts.splice(index, 1);
  }
  res.status(204).end();
});

// Лайки
app.post("/posts/:id/like", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((o) => o.id === postId);
  if (post) {
    post.likes += 1;
    post.liked = true;
    res.send(JSON.stringify({ likes: post.likes, liked: post.liked }));
  } else {
    res.status(404).send(JSON.stringify({ error: "Post not found" }));
  }
});

app.delete("/posts/:id/like", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((o) => o.id === postId);
  if (post && post.likes > 0) {
    post.likes -= 1;
    post.liked = false;
    res.send(JSON.stringify({ likes: post.likes, liked: post.liked }));
  } else {
    res.status(404).send(JSON.stringify({ error: "Post not found" }));
  }
});

// Комментарии
app.get("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((o) => o.id === postId);
  if (post) {
    res.send(JSON.stringify(post.comments));
  } else {
    res.status(404).send(JSON.stringify({ error: "Post not found" }));
  }
});

app.post("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((o) => o.id === postId);
  if (post) {
    const comment = {
      id: Date.now(),
      author: "User",
      content: req.body.content,
      created: Date.now()
    };
    post.comments.push(comment);
    res.send(JSON.stringify(comment));
  } else {
    res.status(404).send(JSON.stringify({ error: "Post not found" }));
  }
});

app.delete("/posts/:id/comments/:commentId", (req, res) => {
  const postId = Number(req.params.id);
  const commentId = Number(req.params.commentId);
  const post = posts.find((o) => o.id === postId);
  if (post) {
    const commentIndex = post.comments.findIndex(c => c.id === commentId);
    if (commentIndex !== -1) {
      post.comments.splice(commentIndex, 1);
      res.status(204).end();
    } else {
      res.status(404).send(JSON.stringify({ error: "Comment not found" }));
    }
  } else {
    res.status(404).send(JSON.stringify({ error: "Post not found" }));
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () =>
  console.log(`The server is running on http://localhost:${port}`)
);