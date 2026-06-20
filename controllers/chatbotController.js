const Chatbot = require('../models/Chatbot')


// CREATE BOT
const createBot = async (req, res) => {

    try {

        const {
            botName,
            businessType,
            welcomeMessage,
            aiPrompt
        } = req.body

        const chatbot = await Chatbot.create({

            userId: req.user.id,

            botName,
            businessType,
            welcomeMessage,
            aiPrompt

        })

        res.status(201).json({
            message: 'Bot Created',
            chatbot
        })

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

}


// GET ALL BOTS
const getBots = async (req, res) => {

    try {

        const bots = await Chatbot.find({
            userId: req.user.id
        })

        res.status(200).json(bots)

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

}

const getSingleBot = async (req, res) => {

    try {

        const bot = await Chatbot.findById(req.params.id)

        if (!bot) {

            return res.status(404).json({
                message: 'Bot not found'
            })

        }

        res.json(bot)

    } catch (error) {

        res.status(500).json({
            message: 'Server Error'
        })

    }

}

module.exports = {
    createBot,
    getBots,getSingleBot
}