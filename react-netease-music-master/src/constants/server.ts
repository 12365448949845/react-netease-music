const LOCAL_ORIGIN = 'http://localhost'
const REMOTE_ORIGIN = 'http://www.uniquemo.cn'

export const PORT = 8080

// REST API 端口：3000（不需要 /api 前缀），GraphQL 端口：4000
export const SERVER = __LOCALHOST__ ? `${LOCAL_ORIGIN}:3000` : `${REMOTE_ORIGIN}/api`
export const GRAPHQL_SERVER = __LOCALHOST__ ? `${LOCAL_ORIGIN}:4000/graphql` : `${REMOTE_ORIGIN}/graphql`
