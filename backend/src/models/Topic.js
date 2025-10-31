// src/models/Topic.js
const mongoose = require('mongoose');

function slugify(text) {
  return text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '') // remove invalid chars
    .replace(/\s+/g, '-') // collapse whitespace and replace by -
    .replace(/-+/g, '-'); // collapse dashes
}

const TopicSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  shortDescription: { type: String, required: true },
  content: { type: String, required: true }, // long HTML/Markdown or plain text
  images: [{ type: String }], // array of image URLs
  createdAt: { type: Date, default: Date.now }
});

// generate/update slug from title
TopicSchema.pre('validate', function (next) {
  if (this.title) {
    this.slug = slugify(this.title);
  }
  next();
});

module.exports = mongoose.model('Topic', TopicSchema);
