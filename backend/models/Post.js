const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    name: String,
    text: String,
  },
  { timestamps: true }  
);

const postSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    image: String,
    likes: { type: Number, default: 0 },
    comments: [commentSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
