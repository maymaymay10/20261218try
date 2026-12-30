import axios from 'axios'

export default async (event) => {
  try {
    // 1. 拿資料
    const { data } = await axios.get(
      'https://data.moa.gov.tw/Service/OpenData/TransService.aspx?UnitId=QcbUEzN6E6DL&IsTransData=1',
    )

    // 2. 看使用者想找貓還是狗
    let kind = ''
    if (event.message.text.includes('貓')) {
      kind = '貓'
    } else if (event.message.text.includes('狗')) {
      kind = '狗'
    }

    // 3. 沒說貓或狗，就反問他，然後結束
    if (kind === '') {
      await event.reply(
        `目前有 ${data.length} 隻毛孩正在等待一個家🐾🏠\n想認養貓還是狗呢？請輸入：認養貓 或 認養狗`,
      )
      return
    }

    // 4. 挑出使用者要的
    const pets = data.filter((value) => {
      return value.animal_kind === kind
    })

    // 5. 回覆
    await event.reply(`目前有 ${pets.length} 隻${kind}正在等待一個家🐾🏠`)
  } catch (error) {
    console.error(error)
    await event.reply('資料暫時無法取得，請稍後再試')
  }
}
