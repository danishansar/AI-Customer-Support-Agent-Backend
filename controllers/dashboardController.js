const Chatbot = require('../models/Chatbot.js')
const Conversation = require('../models/Conversation.js')

const getDashboardStats = async (req, res) => {

    try {
        const totalBots = await Chatbot.countDocuments({
            userId: req.user.id
        })

        const bots = await Chatbot.find({
            userId: req.user.id
        })

        const botIds = bots.map(bot => bot._id)

        // TOTAL CONVERSATIONS
        const totalConversations = await Conversation.countDocuments({
            botId: { $in: botIds }
        })

        // TOTAL CUSTOMERS
        const totalCustomers = await Conversation.distinct('customerMessage')

        // RECENT CHATS — bot name bhi aayega ab
        const recentChats = await Conversation.find({
            botId: { $in: botIds }
        })
            .populate('botId', 'name businessType')
            .sort({ createdAt: -1 })
            .limit(5)

        // BOT WISE CHAT COUNT
        const botWiseChats = await Promise.all(
            bots.map(async (bot) => {
                const count = await Conversation.countDocuments({ botId: bot._id })
                return {
                    name: bot.name,
                    businessType: bot.businessType,
                    chats: count
                }
            })
        )

        // LAST 7 DAYS CHAT VOLUME
        const last7Days = []
        for (let i = 6; i >= 0; i--) {
            const date = new Date()
            date.setDate(date.getDate() - i)
            const start = new Date(date.setHours(0, 0, 0, 0))
            const end = new Date(date.setHours(23, 59, 59, 999))
            const count = await Conversation.countDocuments({
                botId: { $in: botIds },
                createdAt: { $gte: start, $lte: end }
            })
            last7Days.push({
                day: start.toLocaleDateString('en-US', { weekday: 'short' }),
                chats: count,
                resolved: count
            })
        }

        res.json({
            totalBots,
            totalConversations,
            totalCustomers: totalCustomers.length,
            recentChats,
            botWiseChats,
            last7Days
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}

module.exports = { getDashboardStats }