
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/logController');


router.use(auth);

router.get('/',controller.list);

module.exports = router;