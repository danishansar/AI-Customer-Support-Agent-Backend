const mongoose = require('mongoose')

const conversationSchema = new mongoose.Schema({

    botId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Chatbot'
    },

    customerMessage: {
        type: String
    },

    aiReply: {
        type: String
    }

}, {
    timestamps: true
})

module.exports = mongoose.model(
    'Conversation',
    conversationSchema
)

