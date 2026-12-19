const express = require('express');
const router = express.Router();
const { createContact, getContacts } = require('../Controller/formcontroller');
const requireAdmin = require('../middleware/requireAdmin');

router.post('/contact', createContact);
router.get('/contacts', requireAdmin, getContacts);

module.exports = router;
