import React from 'react'
import { Icon } from '@blueprintjs/core'
import styles from './style.module.css'

interface IMVCardProps {
  id: number
  name: string
  artistName: string
  cover: string
  playCount: number
}

const MVCard: React.FC<IMVCardProps> = ({ id, name, artistName, cover, playCount }) => {
  const formatPlayCount = (count: number) => {
    if (count >= 100000000) {
      return `${(count / 100000000).toFixed(0)}亿`
    }
    if (count >= 10000) {
      return `${(count / 10000).toFixed(0)}万`
    }
    return count.toString()
  }

  return (
    <div className={styles.card}>
      <div className={styles.cover}>
        <img src={cover} alt={name} loading="lazy" />
        <div className={styles.playCount}>
          <Icon icon="play" />
          {formatPlayCount(playCount)}
        </div>
      </div>
      <div className={styles.info}>
        <div className={styles.name} title={name}>
          {name}
        </div>
        <div className={styles.artist} title={artistName}>
          {artistName}
        </div>
      </div>
    </div>
  )
}

export default MVCard
