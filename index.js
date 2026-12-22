import 'dotenv/config'
import linebot from 'linebot'
import commandAdopt from './commands/adopt.js'
const bot = linebot({
  channelId: process.env.CHANNEL_ID,
  channelSecret: process.env.CHANNEL_SECRET,
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
})
bot.on('message', (event) => {
  if (event.message.type === 'text') {
    if (event.message.text.startsWith('認養')) {
      commandAdopt(event)
    } else {
      event.reply(event.message.text)
    }
  }
})

bot.listen('/', process.env.PORT || 3000, () => {
  console.log('機器人啟動')
})
