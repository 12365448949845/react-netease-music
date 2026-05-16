import React from 'react'
import { Icon } from '@blueprintjs/core'
import styles from './style.module.css'

interface IVideoCardProps {
  vid: string
  title: string
  coverUrl: string
  playTime: number
  creator: {
    userId: number
    nickname: string
  }
}

const VideoCard: React.FC<IVideoCardProps> = ({ vid, title, coverUrl, playTime, creator }) => {
  const formatPlayTime = (time: number) => {
    if (time >= 100000000) {
      return `${(time / 100000000).toFixed(0)}亿`
    }
    if (time >= 10000) {
      return `${(time / 10000).toFixed(0)}万`
    }
    return time.toString()
  }

  return (
    <div className={styles.card}>
      <div className={styles.cover}>
        <img src={coverUrl} alt={title} loading="lazy" />
        <div className={styles.playTime}>
          <Icon icon="play" />
          {formatPlayTime(playTime)}
        </div>
      </div>
      <div className={styles.info}>
        <div className={styles.title} title={title}>
          {title}
        </div>
        <div className={styles.creator} title={creator.nickname}>
          {creator.nickname}
        </div>
      </div>
    </div>
  )
}

export default VideoCard
