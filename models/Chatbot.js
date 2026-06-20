const mongoose = require('mongoose')

const chatbotSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  botName: {
    type: String,
    required: true
  },

  businessType: {
    type: String,
    required: true
  },

  welcomeMessage: {
    type: String,
    required: true
  },

  aiPrompt: {
    type: String,
    required: true
  }

}, {
  timestamps: true
})

module.exports = mongoose.model(
  'Chatbot',
  chatbotSchema
)