const express = require('express');
const router = express.Router();

// Import controller
const { createContact } = require('../Controller/formcontroller');

// Routes
router.post('/contact', createContact);   // Create a new contact
// Contact submissions contain personal data. Keep listing disabled until an authenticated admin route is configured.    // Get all contacts

module.exports = router;