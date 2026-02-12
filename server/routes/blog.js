const express = require("express");
const router = express.Router();
const slugify = require("slugify");

const Blog = require("../models/Blog");
const Comment = require("../models/Comment");

//get bloh
router.get("/", async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 5;
    const cursor = req.query.cursor;

    const query = cursor ? { _id: { $lt: cursor } } : {};

    const blogs = await Blog.find(query)
      .sort({ _id: -1 })
      .limit(limit + 1);

    const hasNextPage = blogs.length > limit;
    const results = hasNextPage ? blogs.slice(0, -1) : blogs;

    res.json({
      blogs: results,
      nextCursor: hasNextPage
        ? results[results.length - 1]._id
        : null
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch blogs" });
  }
});

//create blog
router.post("/", async (req, res) => {
  try {
    const { title, content, status } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "Title and content required" });
    }

    const slug = slugify(title, { lower: true, strict: true });

    const blog = await Blog.create({
      title,
      slug,
      content,
      status
    });

    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ error: "Failed to create blog" });
  }
});

//likes
router.post("/:id/like", async (req, res) => {
  const { userId } = req.body;
  const blog = await Blog.findById(req.params.id);

  if (!blog) return res.status(404).json({ error: "Blog not found" });

  const index = blog.likes.indexOf(userId);
  if (index === -1) blog.likes.push(userId);
  else blog.likes.splice(index, 1);

  await blog.save();
  res.json({ likesCount: blog.likes.length });
});

//bookmarks
router.post("/:id/bookmark", async (req, res) => {
  const { userId } = req.body;
  const blog = await Blog.findById(req.params.id);

  if (!blog) return res.status(404).json({ error: "Blog not found" });

  const index = blog.bookmarks.indexOf(userId);
  if (index === -1) blog.bookmarks.push(userId);
  else blog.bookmarks.splice(index, 1);

  await blog.save();
  res.json({ bookmarked: index === -1 });
});

//comments
router.post("/:id/comments", async (req, res) => {
  const { userId, text, parentId } = req.body;

  const comment = await Comment.create({
    blogId: req.params.id,
    userId,
    text,
    parentId: parentId || null
  });

  res.json(comment);
});

router.get("/:id/comments", async (req, res) => {
  const comments = await Comment.find({ blogId: req.params.id })
    .sort({ createdAt: -1 });

  res.json(comments);
});

module.exports = router;
