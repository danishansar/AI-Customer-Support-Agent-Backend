const Conversation = require('../models/Conversation.js')

const getConversations = async (req, res) => {
    try {
        const conversations =
            await Conversation.find({

                botId: req.params.botId

            }).sort({ createdAt: -1 })

        res.json(conversations)

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

}

module.exports = { getConversations }