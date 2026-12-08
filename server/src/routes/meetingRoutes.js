const express = require('express');
const c = require('../controllers/meetingController');
const router = express.Router();
router.get('/', c.list);
router.get('/:id', c.getOne);
router.post('/extract', c.extract);
router.delete('/:id', c.remove);
module.exports = router;
