const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema({
  title: String,
  slug: String,
  content: String,
  authorId: mongoose.Schema.Types.ObjectId,
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  views: { type: Number, default: 0 },
  status: { type: String, enum: ["draft", "published"], default: "draft" }
}, { timestamps: true });

module.exports = mongoose.model("Blog", BlogSchema);
