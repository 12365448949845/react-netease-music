import React from 'react'
import { Icon, IconName } from '@blueprintjs/core'
import { useHistory, useLocation } from 'react-router-dom'
import cn from 'classnames'

import ROUTES from 'constants/routes'
import styles from './style.module.css'

interface IMenuItem {
  icon: IconName
  label: string
  active?: boolean
  route: string
}

interface IMenu {
  title?: string
  items: IMenuItem[]
}

const MENU: IMenu[] = [
  {
    items: [
      {
        icon: 'music',
        label: '发现音乐',
        route: ROUTES.DISCOVERY,
      },
      {
        icon: 'mobile-video',
        label: '视频',
        route: ROUTES.VIDEOS,
      },
    ],
  },
  {
    title: '我的音乐',
    items: [
      {
        icon: 'heart',
        label: '我喜欢的音乐',
        route: ROUTES.FAVORITE,
      },
      {
        icon: 'import',
        label: '下载管理',
        route: ROUTES.DOWNLOAD,
      },
    ],
  },
]

interface IProps {
  songlistId?: number
}

const Menus: React.FC<IProps> = ({ songlistId }) => {
  const history = useHistory()
  const { pathname } = useLocation()

  const handleMenuItemClick = (route: string) => {
    // 如果点击的是"我喜欢的音乐"，跳转到对应的歌单详情页
    if (route === ROUTES.FAVORITE && songlistId) {
      history.push(`${ROUTES.SONG_LISTS}/${songlistId}`)
    } else {
      history.push(route)
    }
  }

  return (
    <>
      {MENU.map(({ title, items }, index) => {
        return (
          <div className={styles.block} key={index}>
            {title && <div className={styles.title}>{title}</div>}
            <div className={styles.tabs}>
              {items.map(({ icon, label, route }) => {
                let isActive = pathname.startsWith(route) || (pathname === ROUTES.ROOT && route === ROUTES.DISCOVERY)

                // 如果是"我喜欢的音乐"，检查当前是否在对应的歌单详情页
                if (route === ROUTES.FAVORITE && songlistId) {
                  isActive = pathname === `${ROUTES.SONG_LISTS}/${songlistId}`
                }

                return (
                  <div
                    key={label}
                    className={isActive ? cn(styles.tab, styles.active) : styles.tab}
                    onClick={() => handleMenuItemClick(route)}
                  >
                    <Icon icon={icon} />
                    {label}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </>
  )
}

export default Menus
