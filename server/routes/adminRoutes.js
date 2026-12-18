const express = require('express');
const { protect, admin } = require('../middleware/authMiddleware');
const { getAnalytics, getInventory, updateStock, getCustomers } = require('../controllers/adminController');

const router = express.Router();
router.use(protect, admin);
router.get('/analytics', getAnalytics);
router.get('/inventory', getInventory);
router.put('/inventory/:id', updateStock);
router.get('/customers', getCustomers);

module.exports = router;
