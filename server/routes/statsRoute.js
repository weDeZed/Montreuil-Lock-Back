const express = require('express');
const requireAuth = require('../middleware/requireAuth');
const statsController = require('../controller/statsController');
const router = express.Router();

router.get('/', requireAuth, statsController.getStats);

module.exports = router;
