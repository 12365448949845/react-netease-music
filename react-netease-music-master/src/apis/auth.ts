import axios from 'helpers/axios'
import { ILoginRequest, ILoginResult } from './types/auth'

type LoginFn = (params: ILoginRequest) => Promise<ILoginResult>
type GetQrKeyFn = () => Promise<{ unikey: string }>
type CreateQrFn = (key: string, qrimg?: boolean) => Promise<{ qrurl: string; qrimg: string }>
type CheckQrStatusFn = (key: string) => Promise<{ code: number; message: string; cookie?: string }>

const login: LoginFn = ({ phone, password }) => {
  return axios({
    url: '/login/cellphone',
    params: {
      phone,
      password,
    },
  })
}

const logout = () => {
  return axios({
    method: 'post',
    url: '/logout',
  })
}

// 二维码登录 - 获取 key
const getQrKey: GetQrKeyFn = async () => {
  const response = await axios({
    url: '/login/qr/key',
    params: {
      timestamp: Date.now(),
    },
  })
  return response.data
}

// 二维码登录 - 生成二维码
const createQr: CreateQrFn = async (key, qrimg = true) => {
  const response = await axios({
    url: '/login/qr/create',
    params: {
      key,
      qrimg,
      timestamp: Date.now(),
    },
  })
  return response.data
}

// 二维码登录 - 检查扫码状态
const checkQrStatus: CheckQrStatusFn = async (key) => {
  const response = await axios({
    url: '/login/qr/check',
    params: {
      key,
      timestamp: Date.now(),
    },
  })
  return response
}

export default {
  login,
  logout,
  getQrKey,
  createQr,
  checkQrStatus,
}
