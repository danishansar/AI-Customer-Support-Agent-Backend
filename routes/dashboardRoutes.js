const express = require('express');

const {
    getDashboardStats
} = require('../controllers/dashboardController.js')

const authMiddleware = require('../middleware/authMiddleware.js')

const router = express.Router()

router.get(
    '/',
    authMiddleware,
    getDashboardStats
)

module.exports = router