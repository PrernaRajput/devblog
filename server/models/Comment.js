const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema({
  blogId: mongoose.Schema.Types.ObjectId,
  userId: mongoose.Schema.Types.ObjectId,
  parentId: { type: mongoose.Schema.Types.ObjectId, default: null },
  text: String
}, { timestamps: true });

module.exports = mongoose.model("Comment", CommentSchema);
