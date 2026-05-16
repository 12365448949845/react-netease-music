import React, { useEffect, useState } from 'react'
import { Spinner, Button } from '@blueprintjs/core'
import { message } from '@mui/Notification'

import artistApis from 'apis/artist'
import styles from './style.module.css'

interface IArtist {
  id: number
  name: string
  picUrl: string
  albumSize?: number
  musicSize?: number
  alias?: string[]
}

const Singers = () => {
  const [loading, setLoading] = useState(false)
  const [artists, setArtists] = useState<IArtist[]>([])
  const [type, setType] = useState(1) // 1:男歌手 2:女歌手 3:乐队
  const [area, setArea] = useState(-1) // -1:全部 7:华语 96:欧美 8:日本 16:韩国 0:其他
  const [initial, setInitial] = useState<string>('')

  const typeOptions = [
    { label: '全部', value: -1 },
    { label: '男歌手', value: 1 },
    { label: '女歌手', value: 2 },
    { label: '乐队', value: 3 },
  ]

  const areaOptions = [
    { label: '全部', value: -1 },
    { label: '华语', value: 7 },
    { label: '欧美', value: 96 },
    { label: '日本', value: 8 },
    { label: '韩国', value: 16 },
    { label: '其他', value: 0 },
  ]

  const initialOptions = [
    { label: '热门', value: '' },
    ...Array.from({ length: 26 }, (_, i) => ({
      label: String.fromCharCode(65 + i),
      value: String.fromCharCode(65 + i),
    })),
  ]

  useEffect(() => {
    fetchData()
  }, [type, area, initial])

  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await artistApis.getArtistList({
        type: type === -1 ? undefined : type,
        area: area === -1 ? undefined : area,
        initial: initial || undefined,
        limit: 100,
        offset: 0,
      })
      setArtists(response.artists || [])
    } catch (error) {
      message.error('获取歌手列表失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h2>歌手</h2>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>分类:</span>
          <div className={styles.filterButtons}>
            {typeOptions.map((option) => (
              <Button
                key={option.value}
                className={type === option.value ? styles.activeFilter : ''}
                onClick={() => setType(option.value)}
                minimal
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>地区:</span>
          <div className={styles.filterButtons}>
            {areaOptions.map((option) => (
              <Button
                key={option.value}
                className={area === option.value ? styles.activeFilter : ''}
                onClick={() => setArea(option.value)}
                minimal
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>首字母:</span>
          <div className={styles.filterButtons}>
            {initialOptions.map((option) => (
              <Button
                key={option.value}
                className={initial === option.value ? styles.activeFilter : ''}
                onClick={() => setInitial(option.value)}
                minimal
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className={styles.loading}>
          <Spinner />
        </div>
      ) : (
        <div className={styles.content}>
          {artists.length > 0 ? (
            <div className={styles.artistList}>
              {artists.map((artist) => (
                <div key={artist.id} className={styles.artistItem}>
                  <div className={styles.avatar}>
                    <img src={artist.picUrl} alt={artist.name} />
                  </div>
                  <div className={styles.artistName}>{artist.name}</div>
                  {artist.alias && artist.alias.length > 0 && (
                    <div className={styles.artistAlias}>{artist.alias.join(' / ')}</div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>暂无歌手数据</div>
          )}
        </div>
      )}
    </div>
  )
}

export default Singers
