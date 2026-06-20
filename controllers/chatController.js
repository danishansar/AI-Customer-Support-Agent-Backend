const Chatbot = require('../models/Chatbot.js')
const Conversation = require('../models/Conversation.js')
const generateAIResponse = require('../services/geminiService.js')

const sendMessage = async (req, res) => {

  try {

    const {
      message,
      botId
    } = req.body

    const bot = await Chatbot.findById(botId)

    if (!bot) {

      return res.status(404).json({
        message: 'Bot not found'
      })

    }

    const finalPrompt = `

You are a strict AI assistant for a ${bot.businessType} business.

RULES:

1. ONLY answer questions related to:
${bot.businessType}

2. If user asks unrelated questions:
politely refuse.

3. Never answer coding,
technology,
politics,
general knowledge,
or unrelated topics.

Business Instructions:
${bot.aiPrompt}

Customer Question:
${message}

`

    const aiReply = await generateAIResponse(
      finalPrompt
    )
    await Conversation.create({

      botId,

      customerMessage: message,

      aiReply: aiReply

    })

    res.json({
      reply: aiReply
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: 'AI Error'
    })

  }

}

module.exports = {
  sendMessage
}