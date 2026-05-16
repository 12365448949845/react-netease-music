import axios from 'helpers/axios'

interface IArtist {
  id: number
  name: string
  picUrl: string
  albumSize?: number
  musicSize?: number
  alias?: string[]
}

interface IGetArtistListParams {
  type?: number // 1:男歌手 2:女歌手 3:乐队
  area?: number // -1:全部 7:华语 96:欧美 8:日本 16:韩国 0:其他
  initial?: string // a-z/A-Z
  limit?: number
  offset?: number
}

type GetArtistListFn = (params: IGetArtistListParams) => Promise<{ artists: IArtist[]; more: boolean }>

const getArtistList: GetArtistListFn = async ({ type = 1, area = -1, initial, limit = 30, offset = 0 }) => {
  const response = await axios({
    url: '/artist/list',
    params: {
      type,
      area,
      initial,
      limit,
      offset,
    },
  })
  return response
}

export default {
  getArtistList,
}
