import React, { useEffect, useState, useContext } from 'react'
import { Spinner, Button, Dialog } from '@blueprintjs/core'
import { message } from '@mui/Notification'

import MusicList from 'components/MusicList'
import userApis from 'apis/user'
import { LogStateContext } from 'reducers/log'
import { PlayMusicDispatchContext, ACTIONS } from 'reducers/playMusic'
import { createMusic } from 'helpers/business'
import styles from './style.module.css'

const Cloud = () => {
  const [loading, setLoading] = useState(false)
  const [cloudData, setCloudData] = useState([])
  const [total, setTotal] = useState(0)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedSongId, setSelectedSongId] = useState<number | null>(null)

  const logState = useContext(LogStateContext)
  const dispatch = useContext(PlayMusicDispatchContext)
  const { user } = logState

  const fetchCloudData = async () => {
    if (!user.userId) {
      return
    }

    setLoading(true)
    try {
      const response = await userApis.getUserCloud({
        limit: 200,
        offset: 0,
      })
      setCloudData(response.data || [])
      setTotal(response.count || 0)
    } catch (error) {
      message.error('获取云盘数据失败')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCloudData()
  }, [user.userId])

  const handleDelete = async () => {
    if (!selectedSongId) return

    try {
      await userApis.deleteCloudMusic(selectedSongId)
      message.success('删除成功')
      setDeleteDialogOpen(false)
      fetchCloudData()
    } catch (error) {
      message.error('删除失败')
    }
  }

  const songs = cloudData.map((item: any) => {
    const song = item.simpleSong
    return {
      ...song,
      // 确保数据格式正确
      artists: song.ar || song.artists || [],
      album: song.al || song.album || {},
      addTime: item.addTime,
      fileSize: item.fileSize,
    }
  })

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
        <div className={styles.empty}>请先登录查看云盘</div>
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
            <div className={styles.title}>
              <h2>我的音乐云盘</h2>
              <span className={styles.count}>共 {total} 首</span>
            </div>
          </div>
          <div className={styles.content}>
            {songs.length > 0 ? (
              <MusicList data={songs} onPlayAll={playAll} />
            ) : (
              <div className={styles.empty}>
                <p>云盘暂无音乐</p>
                <p className={styles.hint}>云盘音乐需要通过网易云客户端上传</p>
              </div>
            )}
          </div>

          <Dialog
            isOpen={deleteDialogOpen}
            onClose={() => setDeleteDialogOpen(false)}
            title="确认删除"
          >
            <div className={styles.dialogBody}>
              <p>确定要从云盘删除这首歌曲吗？</p>
              <p className={styles.warning}>删除后无法恢复</p>
            </div>
            <div className={styles.dialogFooter}>
              <Button onClick={() => setDeleteDialogOpen(false)}>取消</Button>
              <Button intent="danger" onClick={handleDelete}>删除</Button>
            </div>
          </Dialog>
        </>
      )}
    </div>
  )
}

export default Cloud
