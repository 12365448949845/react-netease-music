import React, { useEffect, useState, useContext } from 'react'
import { Spinner, Button } from '@blueprintjs/core'
import { message } from '@mui/Notification'

import Songlists from 'components/Songlists'
import songlistApis from 'apis/songlist'
import { LogStateContext } from 'reducers/log'
import styles from './style.module.css'

const Collection = () => {
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('create')
  const [createList, setCreateList] = useState([])
  const [collectList, setCollectList] = useState([])

  const logState = useContext(LogStateContext)
  const { user } = logState

  useEffect(() => {
    if (!user.userId) {
      return
    }

    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await songlistApis.getUserSonglist(user.userId)
        setCreateList(response.create || [])
        setCollectList(response.collect || [])
      } catch (error) {
        message.error('获取歌单失败')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user.userId])

  const currentList = activeTab === 'create' ? createList : collectList

  if (!user.userId) {
    return (
      <div className={styles.root}>
        <div className={styles.empty}>请先登录查看收藏</div>
      </div>
    )
  }

  return (
    <div className={styles.root}>
      {loading ? (
        <div className={styles.loading}>
          <Spinner />
        </div>
      ) : (
        <>
          <div className={styles.header}>
            <h2>我的收藏</h2>
            <div className={styles.tabs}>
              <Button
                className={activeTab === 'create' ? styles.activeTab : ''}
                onClick={() => setActiveTab('create')}
                minimal
              >
                创建的歌单
              </Button>
              <Button
                className={activeTab === 'collect' ? styles.activeTab : ''}
                onClick={() => setActiveTab('collect')}
                minimal
              >
                收藏的歌单
              </Button>
            </div>
          </div>
          <div className={styles.content}>
            {currentList.length > 0 ? (
              <Songlists data={currentList} />
            ) : (
              <div className={styles.empty}>
                {activeTab === 'create' ? '暂无创建的歌单' : '暂无收藏的歌单'}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Collection
