import axios from 'axios'

export default async (event) => {
  try {
    const { data } = await axios.get(
      'https://data.moa.gov.tw/Service/OpenData/TransService.aspx?UnitId=QcbUEzN6E6DL&IsTransData=1',
    )

    await event.reply(`目前有 ${data.length} 隻毛孩正在等待一個家🐾🏠`)
  } catch (error) {
    console.error(error)
    await event.reply('資料暫時無法取得，請稍後再試')
  }
}
