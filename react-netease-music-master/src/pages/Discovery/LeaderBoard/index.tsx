import React, { useEffect, useState } from 'react'
import { Spinner } from '@blueprintjs/core'
import { message } from '@mui/Notification'
import { useHistory } from 'react-router-dom'

import toplistApis from 'apis/toplist'
import styles from './style.module.css'

interface IToplist {
  id: number
  name: string
  coverImgUrl: string
  updateFrequency: string
  playCount?: number
  trackCount?: number
  description?: string
}

const LeaderBoard = () => {
  const [loading, setLoading] = useState(false)
  const [toplists, setToplists] = useState<IToplist[]>([])
  const history = useHistory()

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await toplistApis.getToplist()
        setToplists(response)
      } catch (error) {
        message.error('获取排行榜失败')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleClick = (id: number) => {
    history.push(`/songlists/${id}`)
  }

  const formatPlayCount = (count?: number) => {
    if (!count) return '0'
    if (count >= 100000000) {
      return `${(count / 100000000).toFixed(1)}亿`
    }
    if (count >= 10000) {
      return `${(count / 10000).toFixed(1)}万`
    }
    return count.toString()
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
            <h2>排行榜</h2>
          </div>
          <div className={styles.content}>
            {toplists.map((item) => (
              <div
                key={item.id}
                className={styles.toplistItem}
                onClick={() => handleClick(item.id)}
              >
                <div className={styles.cover}>
                  <img src={item.coverImgUrl} alt={item.name} />
                  <div className={styles.playCount}>
                    <i className="iconfont icon-play" />
                    <span>{formatPlayCount(item.playCount)}</span>
                  </div>
                </div>
                <div className={styles.info}>
                  <div className={styles.name}>{item.name}</div>
                  <div className={styles.updateFrequency}>{item.updateFrequency}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default LeaderBoard
