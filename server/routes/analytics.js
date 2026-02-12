const router = require("express").Router();
const Blog = require("../models/Blog");
const Comment = require("../models/Comment");

router.get("/summary", async (req, res) => {
  const blogs = await Blog.find({ status: "published" });

  const blogIds = blogs.map(b => b._id);

  const totalViews = blogs.reduce((sum, b) => sum + b.views, 0);
  const totalLikes = blogs.reduce((sum, b) => sum + b.likes.length, 0);
  const totalBlogs = blogs.length;

  const totalComments = await Comment.countDocuments({
    blogId: { $in: blogIds }
  });

  res.json({
    totalBlogs,
    totalViews,
    totalLikes,
    totalComments
  });
});

module.exports = router;
