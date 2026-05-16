import axios from 'helpers/axios'

interface IMV {
  id: number
  name: string
  artistName: string
  artistId: number
  cover: string
  playCount: number
  duration: number
}

interface IVideo {
  vid: string
  title: string
  coverUrl: string
  playTime: number
  creator: {
    userId: number
    nickname: string
  }
}

// 获取推荐MV
type GetRecommendMVFn = () => Promise<IMV[]>

const getRecommendMV: GetRecommendMVFn = async () => {
  const response = await axios({
    url: '/personalized/mv',
  })
  return response.result || []
}

// 获取最新MV
type GetTopMVFn = (params?: { limit?: number; offset?: number }) => Promise<IMV[]>

const getTopMV: GetTopMVFn = async ({ limit = 30, offset = 0 } = {}) => {
  const response = await axios({
    url: '/mv/first',
    params: { limit, offset },
  })
  return response.data || []
}

// 获取全部MV
type GetAllMVFn = (params?: { limit?: number; offset?: number; area?: string; order?: string }) => Promise<IMV[]>

const getAllMV: GetAllMVFn = async ({ limit = 30, offset = 0, area = '全部', order = '上升最快' } = {}) => {
  const response = await axios({
    url: '/mv/all',
    params: { limit, offset, area, order },
  })
  return response.data || []
}

// 获取推荐视频
type GetRecommendVideoFn = () => Promise<IVideo[]>

const getRecommendVideo: GetRecommendVideoFn = async () => {
  const response = await axios({
    url: '/video/timeline/recommend',
  })
  return response.datas || []
}

// 获取全部视频
type GetAllVideoFn = (params?: { offset?: number }) => Promise<IVideo[]>

const getAllVideo: GetAllVideoFn = async ({ offset = 0 } = {}) => {
  const response = await axios({
    url: '/video/timeline/all',
    params: { offset },
  })
  return response.datas || []
}

// 获取视频分类列表
type GetVideoCategoryFn = () => Promise<any[]>

const getVideoCategory: GetVideoCategoryFn = async () => {
  const response = await axios({
    url: '/video/category/list',
  })
  return response.data || []
}

// 获取视频分组（热门视频，不基于用户）
type GetVideoGroupFn = (params: { id: number; offset?: number }) => Promise<IVideo[]>

const getVideoGroup: GetVideoGroupFn = async ({ id, offset = 0 }) => {
  const response = await axios({
    url: '/video/group',
    params: { id, offset },
  })
  return response.datas || []
}

// 获取相关视频（通过视频ID获取相关视频）
type GetRelatedVideoFn = (id: string) => Promise<IVideo[]>

const getRelatedVideo: GetRelatedVideoFn = async (id) => {
  const response = await axios({
    url: '/related/allvideo',
    params: { id },
  })
  return response.data || []
}

export default {
  getRecommendMV,
  getTopMV,
  getAllMV,
  getRecommendVideo,
  getAllVideo,
  getVideoCategory,
  getVideoGroup,
  getRelatedVideo,
}
