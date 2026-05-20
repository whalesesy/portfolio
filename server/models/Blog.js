const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a blog title'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Please add blog content'],
    },
    excerpt: {
      type: String,
      required: [true, 'Please add a blog excerpt'],
    },
    category: {
      type: String,
      default: 'General Security',
    },
    readTime: {
      type: String,
      default: '5 mins',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Blog', blogSchema);
