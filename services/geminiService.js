const OpenAI = require('openai')

const client = new OpenAI({

  baseURL: 'https://openrouter.ai/api/v1',

  apiKey: process.env.OPENROUTER_API_KEY

})

const generateAIResponse = async (
  prompt
) => {

  try {

    const completion =
      await client.chat.completions.create({

        model: 'deepseek/deepseek-chat',

        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]

      })

    return completion.choices[0].message.content

  } catch (error) {

    console.log(error)

    return 'AI Error'

  }

}

module.exports = generateAIResponse