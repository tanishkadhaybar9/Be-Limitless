const express = require('express');
const router = express.Router();
const resources = require('../data/resourceData');

router.get('/', (req, res) => {
  res.json(resources);
});

module.exports = router;
