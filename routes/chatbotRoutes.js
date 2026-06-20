const express = require('express')

const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')

const {
  createBot,
  getBots,getSingleBot
} = require('../controllers/chatbotController')


// CREATE BOT
router.post(
  '/',
  authMiddleware,
  createBot
)


// GET ALL BOTS
router.get(
  '/',
  authMiddleware,
  getBots
)
router.get('/:id', getSingleBot)
module.exports = router