import React, { useEffect, useState, useContext } from 'react'
import { Spinner, Button } from '@blueprintjs/core'
import { message } from '@mui/Notification'

import MusicList from 'components/MusicList'
import userApis from 'apis/user'
import { LogStateContext } from 'reducers/log'
import { PlayMusicDispatchContext, ACTIONS } from 'reducers/playMusic'
import { createMusic } from 'helpers/business'
import styles from './style.module.css'

const Download = () => {
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [allData, setAllData] = useState<any[]>([])
  const [weekData, setWeekData] = useState<any[]>([])

  const logState = useContext(LogStateContext)
  const dispatch = useContext(PlayMusicDispatchContext)
  const { user } = logState

  useEffect(() => {
    if (!user.userId) {
      return
    }

    const fetchData = async () => {
      setLoading(true)
      try {
        // type: 1 获取最近一周数据
        const weekResponse = await userApis.getUserRecord({
          uid: user.userId,
          type: 1,
        })
        console.log('Week Response:', weekResponse)

        // type: 0 获取所有时间数据
        const allResponse = await userApis.getUserRecord({
          uid: user.userId,
          type: 0,
        })
        console.log('All Response:', allResponse)

        setAllData(allResponse.allData || allResponse.weekData || [])
        setWeekData(weekResponse.weekData || weekResponse.allData || [])
      } catch (error) {
        console.error('获取听歌排行失败:', error)
        message.error('获取听歌排行失败')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user.userId])

  const currentData = activeTab === 'all' ? allData : weekData
  const songs = currentData.map((item: any) => {
    const song = item.song
    return {
      ...song,
      // 确保数据格式正确
      artists: song.ar || song.artists || [],
      album: song.al || song.album || {},
      duration: song.dt || song.duration || 0,
      playCount: item.playCount,
      score: item.score,
    }
  })

  // 按播放次数排序（从高到低）
  const sortedSongs = songs.sort((a, b) => b.playCount - a.playCount)

  const playAll = (autoPlay?: boolean) => {
    const list = songs.map((item: any) => createMusic(item))

    dispatch({
      type: ACTIONS.SET_PLAY_LIST,
      payload: { playList: list },
    })

    if (autoPlay && list.length > 0) {
      dispatch({
        type: ACTIONS.PLAY,
        payload: {
          musicId: list[0].id,
          music: list[0],
        },
      })
    }
  }

  if (!user.userId) {
    return (
      <div className={styles.root}>
        <div className={styles.empty}>请先登录查看听歌排行</div>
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
            <h2>听歌排行</h2>
            <div className={styles.tabs}>
              <Button
                className={activeTab === 'all' ? styles.activeTab : ''}
                onClick={() => setActiveTab('all')}
                minimal
              >
                所有时间
              </Button>
              <Button
                className={activeTab === 'week' ? styles.activeTab : ''}
                onClick={() => setActiveTab('week')}
                minimal
              >
                最近一周
              </Button>
            </div>
          </div>
          <div className={styles.content}>
            {sortedSongs.length > 0 ? (
              <MusicList data={sortedSongs} onPlayAll={playAll} />
            ) : (
              <div className={styles.empty}>暂无播放记录</div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Download
