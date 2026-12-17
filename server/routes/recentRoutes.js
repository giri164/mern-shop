const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getRecent, syncRecent, addRecent } = require('../controllers/recentController');

const router = express.Router();
router.use(protect);
router.get('/', getRecent);
router.post('/sync', syncRecent);
router.post('/:productId', addRecent);

module.exports = router;
