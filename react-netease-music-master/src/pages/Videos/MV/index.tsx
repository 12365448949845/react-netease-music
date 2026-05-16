import React, { useEffect, useState } from 'react'
import { Spinner } from '@blueprintjs/core'

import MVCard from 'components/MVCard'
import mvApis from 'apis/mv'
import styles from './style.module.css'

const MV = () => {
  const [loading, setLoading] = useState(false)
  const [mvList, setMvList] = useState<any[]>([])

  useEffect(() => {
    const fetchMVs = async () => {
      setLoading(true)
      try {
        // 同时获取推荐MV、最新MV和全部MV
        const [recommendData, topData, allData] = await Promise.all([
          mvApis.getRecommendMV(),
          mvApis.getTopMV({ limit: 50 }),
          mvApis.getAllMV({ limit: 30 })
        ])

        console.log('Recommend MV:', recommendData)
        console.log('Top MV:', topData)
        console.log('All MV:', allData)

        // 合并数据并统一字段名
        const allMVs = [
          ...recommendData.map((mv: any) => ({
            ...mv,
            cover: mv.cover || mv.picUrl || mv.imgurl || mv.coverUrl
          })),
          ...topData.map((mv: any) => ({
            ...mv,
            cover: mv.cover || mv.picUrl || mv.imgurl || mv.coverUrl
          })),
          ...allData.map((mv: any) => ({
            ...mv,
            cover: mv.cover || mv.picUrl || mv.imgurl || mv.coverUrl
          }))
        ]

        // 去重
        const uniqueMVs = Array.from(
          new Map(allMVs.map(mv => [mv.id, mv])).values()
        )

        console.log('Unique MVs:', uniqueMVs)

        setMvList(uniqueMVs)
      } catch (error) {
        console.error('获取推荐MV失败:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMVs()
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
            <h2>推荐MV</h2>
          </div>
          <div className={styles.mvGrid}>
            {mvList.map((mv) => (
              <MVCard
                key={mv.id}
                id={mv.id}
                name={mv.name}
                artistName={mv.artistName}
                cover={mv.cover}
                playCount={mv.playCount}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default MV
