// src/routes/topicRoutes.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/topicController');
const { auth, requireManager } = require('../middleware/auth');
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get('/', ctrl.getAllTopics);            // GET /api/topics
router.get('/:slug', ctrl.getTopicBySlug);     // GET /api/topics/:slug

// future manager-only endpoints
router.post('/', auth, requireManager, upload.array('images', 10), ctrl.createTopic);
router.put('/:slug', auth, requireManager, upload.array('images', 10), ctrl.updateTopic);
router.delete('/:slug', auth, requireManager, ctrl.deleteTopic);

module.exports = router;
