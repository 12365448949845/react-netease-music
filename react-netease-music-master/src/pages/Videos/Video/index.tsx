import React, { useEffect, useState } from 'react'
import { Spinner } from '@blueprintjs/core'

import VideoCard from 'components/VideoCard'
import mvApis from 'apis/mv'
import styles from './style.module.css'

const Video = () => {
  const [loading, setLoading] = useState(false)
  const [videoList, setVideoList] = useState<any[]>([])

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true)
      try {
        // 使用推荐视频和全部视频接口
        const [recommendData, allData] = await Promise.all([
          mvApis.getRecommendVideo(),
          mvApis.getAllVideo({ offset: 0 })
        ])

        console.log('Recommend Video data:', recommendData)
        console.log('All Video data:', allData)

        // 合并数据
        const allVideos = [...recommendData, ...allData]

        console.log('All videos before filter:', allVideos.length)

        // 过滤掉无效数据并提取data字段
        const validVideos = allVideos.filter((video: any) => {
          if (!video || !video.data) {
            return false
          }
          const data = video.data
          if (!data.vid || !data.title || !data.coverUrl || !data.creator) {
            return false
          }
          return true
        }).map((video: any) => video.data)

        console.log('Valid videos:', validVideos.length)

        // 去重
        const uniqueVideos = Array.from(
          new Map(validVideos.map(v => [v.vid, v])).values()
        )

        console.log('Unique Videos:', uniqueVideos.length)

        setVideoList(uniqueVideos)
      } catch (error) {
        console.error('获取视频失败:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [])

  return (
    <div className={styles.root}>
      {loading ? (
        <div className={styles.loading}>
          <Spinner />
        </div>
      ) : (
        <>
          <div className={styles.header}>
            <h2>推荐视频</h2>
          </div>
          {videoList.length > 0 ? (
            <div className={styles.videoGrid}>
              {videoList.map((video) => (
                <VideoCard
                  key={video.vid}
                  vid={video.vid}
                  title={video.title}
                  coverUrl={video.coverUrl}
                  playTime={video.playTime || 0}
                  creator={video.creator}
                />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>暂无视频数据</div>
          )}
        </>
      )}
    </div>
  )
}

export default Video
