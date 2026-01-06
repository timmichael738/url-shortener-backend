const express = require('express');
const fetchUrl = require('../controllers/redirectUrl');
const router = express.Router();

router.get('/:code', fetchUrl);

module.exports = router;