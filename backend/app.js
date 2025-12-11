const Koa = require('koa')
const app = new Koa()
const initManager = require('./core/init')
const parser = require('koa-bodyparser')
const catchError = require('./middlewares/exceptions')
const cors = require('koa2-cors')

const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 3001
const MAX_PORT_RETRIES = 5

app.use(parser())
app.use(catchError)
app.use(
  cors({
    origin: function(ctx) {
      return '*'
      // return 'http://couy.xyz/rpg'; //只允许http://localhost:8080这个域名的请求
    },
  })
)

initManager.initCore(app)

const startServer = (port, retriesLeft) => {
  const server = app.listen(port, () => {
    console.log(`[leaderboard] 서버가 포트 ${port}에서 실행 중입니다.`)
  })

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && retriesLeft > 0) {
      const nextPort = port + 1
      console.warn(`[leaderboard] 포트 ${port}가 사용 중입니다. 포트 ${nextPort}로 재시도합니다.`)
      startServer(nextPort, retriesLeft - 1)
      return
    }

    console.error('[leaderboard] 서버 시작 실패:', err)
    process.exit(1)
  })

  return server
}

startServer(DEFAULT_PORT, MAX_PORT_RETRIES)
