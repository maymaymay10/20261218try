import axios from 'axios'

export default async (event) => {
  try {
    const { data } = await axios.get(
      'https://data.taipei/api/v1/dataset/40d79051-1839-4d00-855f-be88f1e06caf?scope=resourceAquire&limit=1000',
    )

    // 去掉「動物醫院」和把"一段"變成"1段"，剩下「大安區」
    const area = event.message.text
      .replace('動物醫院', '')
      .replace('動物診所', '')
      .replace('醫院', '')
      .replace('診所', '')
      .replace('一段', '1段')
      .replace('二段', '2段')
      .replace('三段', '3段')
      .replace('四段', '4段')
      .replace('五段', '5段')
      .replace('六段', '6段')
      .replace('七段', '7段')
      .replace('八段', '8段')
      .replace('九段', '9段')
      .trim()

    // 留下地址有「大安區」的，只拿 3 家
    const vets = data.result.results
      .filter((value) => {
        return value.地址.includes(area)
      })
      .slice(0, 3)
    if (area === '' || vets.length === 0) {
      await event.reply('請輸入臺北市的行政區或路名，例如：\n大安區動物醫院\n興隆路三段診所')
      return
    }

    // 每一家變成一段文字
    const texts = vets.map((value) => {
      return `🏥 ${value.動物醫院名稱}\n📍 ${value.地址}\n📞 02-${value.電話}`
    })

    await event.reply(texts.join('\n\n'))
  } catch (error) {
    console.error(error)
    await event.reply('資料暫時無法取得，請稍後再試')
  }
}
