import 'dotenv/config'
import linebot from 'linebot'
import commandAdopt from './commands/adopt.js'
import commandVet from './commands/vet.js'
//建立機器人---------------------------
const bot = linebot({
  channelId: process.env.CHANNEL_ID,
  channelSecret: process.env.CHANNEL_SECRET,
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
})
//收到訊息做什麼-----------------------
bot.on('message', (event) => {
  if (event.message.type === 'text') {
    if (event.message.text.includes('認養') || event.message.text.includes('領養')) {
      commandAdopt(event)
    } else if (event.message.text.includes('醫院') || event.message.text.includes('診所')) {
      commandVet(event)
    } else {
      event.reply(event.message.text)
    }
  }
})
//開始等待訊息----------------------
bot.listen('/', process.env.PORT || 3000, () => {
  console.log('機器人啟動')
})
