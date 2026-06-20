const express = require('express')
const router = express.Router()
const { getConversations } = require('../controllers/conversationController')
router.get('/:botId', getConversations)

module.exports = router