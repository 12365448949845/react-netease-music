import axios from 'helpers/axios'
import { IMyMusic } from './types/business'

interface IPlayRecord {
  playCount: number
  score: number
  song: IMyMusic
}

interface ICloudMusic {
  simpleSong: IMyMusic
  songId: number
  addTime: number
  fileSize: number
}

// 获取听歌排行
type GetUserRecordFn = (params: { uid: number; type: 0 | 1 }) => Promise<{
  weekData: IPlayRecord[]
  allData: IPlayRecord[]
}>

const getUserRecord: GetUserRecordFn = async ({ uid, type }) => {
  const response = await axios({
    url: '/user/record',
    params: { uid, type },
  })
  return response
}

// 获取云盘数据
type GetUserCloudFn = (params: { limit?: number; offset?: number }) => Promise<{
  data: ICloudMusic[]
  count: number
}>

const getUserCloud: GetUserCloudFn = async ({ limit = 30, offset = 0 }) => {
  const response = await axios({
    url: '/user/cloud',
    params: { limit, offset },
  })
  return response
}

// 删除云盘音乐
type DeleteCloudMusicFn = (id: number) => Promise<any>

const deleteCloudMusic: DeleteCloudMusicFn = async (id) => {
  const response = await axios({
    url: '/user/cloud/del',
    params: { id },
  })
  return response
}

export default {
  getUserRecord,
  getUserCloud,
  deleteCloudMusic,
}
