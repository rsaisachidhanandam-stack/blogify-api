const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    data: [],
    message: 'List of posts'
  });
});

module.exports = router;
