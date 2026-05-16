import axios from 'helpers/axios'

interface IToplist {
  id: number
  name: string
  coverImgUrl: string
  updateFrequency: string
  playCount?: number
  trackCount?: number
  description?: string
}

type GetToplistFn = () => Promise<IToplist[]>
type GetToplistDetailFn = (id: number) => Promise<any>

const getToplist: GetToplistFn = async () => {
  const response = await axios({
    url: '/toplist',
  })
  return response.list || []
}

const getToplistDetail: GetToplistDetailFn = async (id) => {
  const response = await axios({
    url: '/playlist/detail',
    params: { id },
  })
  return response.playlist
}

export default {
  getToplist,
  getToplistDetail,
}
