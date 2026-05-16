import React from 'react'
import { Dialog, InputGroup, Button, IDialogProps, Spinner } from '@blueprintjs/core'

import authApis from 'apis/auth'
import useAsyncFn from 'hooks/useAsyncFn'
import { noop } from 'helpers/fn'
import { LogDispatchContext, ACTIONS } from 'reducers/log'
import styles from './style.module.css'

interface IProps extends IDialogProps {
  onClose: () => void
}

const { useState, useContext, useEffect, useRef } = React

const LoginDialog: React.FC<IProps> = ({ isOpen, onClose = noop }) => {
  const dispatch = useContext(LogDispatchContext)
  const [activeTab, setActiveTab] = useState<string>('qr')
  const [phone, setPhone] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [loginState, loginFn] = useAsyncFn(authApis.login)
  const { loading, error } = loginState

  // 二维码登录状态
  const [qrImg, setQrImg] = useState<string>('')
  const [qrKey, setQrKey] = useState<string>('')
  const [qrStatus, setQrStatus] = useState<string>('loading') // loading, waiting, scanned, expired, success
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // 生成二维码
  const generateQr = async () => {
    try {
      setQrStatus('loading')
      const keyRes = await authApis.getQrKey()
      const qrRes = await authApis.createQr(keyRes.unikey, true)
      setQrKey(keyRes.unikey)
      setQrImg(qrRes.qrimg)
      setQrStatus('waiting')
      startPolling(keyRes.unikey)
    } catch (err) {
      console.error('生成二维码失败', err)
      setQrStatus('expired')
    }
  }

  // 轮询检查扫码状态
  const startPolling = (key: string) => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }

    timerRef.current = setInterval(async () => {
      try {
        const res = await authApis.checkQrStatus(key)

        // 800: 二维码过期
        // 801: 等待扫码
        // 802: 待确认
        // 803: 授权登录成功
        if (res.code === 800) {
          setQrStatus('expired')
          if (timerRef.current) clearInterval(timerRef.current)
        } else if (res.code === 802) {
          setQrStatus('scanned')
        } else if (res.code === 803) {
          setQrStatus('success')
          if (timerRef.current) clearInterval(timerRef.current)

          // 登录成功，获取用户信息
          handleQrLoginSuccess(res)
        }
      } catch (err) {
        console.error('检查扫码状态失败', err)
      }
    }, 3000)
  }

  // 二维码登录成功
  const handleQrLoginSuccess = async (res: any) => {
    try {
      // 从 cookie 中解析用户信息
      const cookies = res.cookie?.split(';') || []
      let userId = ''

      for (const cookie of cookies) {
        if (cookie.includes('MUSIC_U=')) {
          // 这里需要调用获取用户信息的接口
          // 暂时使用 cookie 登录
          break
        }
      }

      // 获取登录状态
      const statusRes = await fetch('http://localhost:3000/login/status', {
        credentials: 'include',
      }).then(r => r.json())

      if (statusRes.data?.profile) {
        dispatch({
          type: ACTIONS.LOGIN,
          payload: {
            user: {
              ...statusRes.data,
              userId: statusRes.data.profile.userId,
              profile: statusRes.data.profile,
            },
          },
        })
        onClose()
      }
    } catch (err) {
      console.error('处理登录成功失败', err)
    }
  }

  // 密码登录
  const handleLogin = async () => {
    const result = await loginFn({ phone, password })
    if (result && result.profile) {
      dispatch({
        type: ACTIONS.LOGIN,
        payload: {
          user: {
            ...result,
            userId: result.profile.userId,
          },
        },
      })
      onClose()
    }
  }

  // 切换到二维码登录时生成二维码
  useEffect(() => {
    if (isOpen && activeTab === 'qr') {
      generateQr()
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isOpen, activeTab])

  // 渲染二维码登录内容
  const renderQrLogin = () => {
    if (qrStatus === 'loading') {
      return (
        <div className={styles.qrContainer}>
          <Spinner size={50} />
          <p>正在生成二维码...</p>
        </div>
      )
    }

    if (qrStatus === 'expired') {
      return (
        <div className={styles.qrContainer}>
          <p>二维码已过期</p>
          <Button onClick={generateQr}>刷新二维码</Button>
        </div>
      )
    }

    return (
      <div className={styles.qrContainer}>
        {qrImg && <img src={qrImg} alt="登录二维码" className={styles.qrImg} />}
        {qrStatus === 'waiting' && <p>请使用网易云音乐 APP 扫码登录</p>}
        {qrStatus === 'scanned' && <p className={styles.scanned}>扫描成功，请在手机上确认</p>}
        {qrStatus === 'success' && <p className={styles.success}>登录成功！</p>}
      </div>
    )
  }

  return (
    <Dialog style={{ width: '450px' }} title='登录' isOpen={isOpen} onClose={onClose}>
      <div className={styles.content}>
        <div className={styles.tabButtons}>
          <Button
            className={activeTab === 'qr' ? styles.activeTab : ''}
            onClick={() => setActiveTab('qr')}
            minimal
          >
            扫码登录
          </Button>
          <Button
            className={activeTab === 'password' ? styles.activeTab : ''}
            onClick={() => setActiveTab('password')}
            minimal
          >
            密码登录
          </Button>
        </div>

        {activeTab === 'qr' ? (
          renderQrLogin()
        ) : (
          <div className={styles.passwordLogin}>
            <InputGroup
              placeholder='请输入手机号'
              leftIcon='mobile-phone'
              value={phone}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setPhone(event.target.value)
              }}
            />
            <InputGroup
              placeholder='请输入密码'
              leftIcon='lock'
              type='password'
              value={password}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setPassword(event.target.value)
              }}
            />
            {error && <div className='error'>{error.message}</div>}

            <div className={styles.loginBtn}>
              <Button onClick={handleLogin} loading={loading} intent="primary">
                登录
              </Button>
            </div>
            <div className={styles.hint}>
              提示：密码登录可能需要验证码，推荐使用扫码登录
            </div>
          </div>
        )}
      </div>
    </Dialog>
  )
}

export default LoginDialog
