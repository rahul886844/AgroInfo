// src/controllers/topicController.js
const Topic = require('../models/Topic');

exports.getAllTopics = async (req, res) => {
  try {
    const topics = await Topic.find().sort({ createdAt: -1 }).select('title shortDescription images slug');
    res.json({ success: true, data: topics });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getTopicBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const topic = await Topic.findOne({ slug });
    if (!topic) return res.status(404).json({ success: false, message: 'Topic not found' });
    res.json({ success: true, data: topic });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// (Optional) Create / Update / Delete for future manager features:
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

async function uploadBufferToCloudinary(buffer, folder) {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
}

exports.createTopic = async (req, res) => {
  try {
    const { title, shortDescription, content } = req.body;
    const folder = process.env.CLOUDINARY_FOLDER || 'agroinfo/topics';
    const uploadedImages = [];
    if (req.files && req.files.length) {
      for (const f of req.files) {
        const result = await uploadBufferToCloudinary(f.buffer, folder);
        uploadedImages.push(result.secure_url);
      }
    }
    const t = new Topic({ title, shortDescription, content, images: uploadedImages });
    await t.save();
    res.status(201).json({ success: true, data: t });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateTopic = async (req, res) => {
  try {
    const { slug } = req.params;
    const existing = await Topic.findOne({ slug });
    if (!existing) return res.status(404).json({ success: false, message: 'Topic not found' });

    const { title, shortDescription, content } = req.body;
    const hasNewImages = (req.files && req.files.length > 0);
    if (title) existing.title = title;
    if (shortDescription !== undefined) existing.shortDescription = shortDescription;
    if (content !== undefined) existing.content = content;
    if (hasNewImages) {
      const folder = process.env.CLOUDINARY_FOLDER || 'agroinfo/topics';
      const urls = [];
      for (const f of req.files) {
        const result = await uploadBufferToCloudinary(f.buffer, folder);
        urls.push(result.secure_url);
      }
      existing.images = urls;
    }

    // recompute slug if title changed
    if (title) {
      const slugify = (text) => text.toString().trim().toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
      existing.slug = slugify(title);
    }

    await existing.save();
    res.json({ success: true, data: existing });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteTopic = async (req, res) => {
  try {
    const { slug } = req.params;
    const removed = await Topic.findOneAndDelete({ slug });
    if (!removed) return res.status(404).json({ success: false, message: 'Topic not found' });
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
