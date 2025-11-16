const Router = require('koa-router')
const router = new Router({
  prefix: '/api/leaderboard'
})

// 메모리 기반 리더보드 저장소
const leaderboard = []

// 점수 추가 또는 업데이트
router.post('/score', async (ctx) => {
  try {
    const body = ctx.request.body

    // 요청 필드 검증
    if (!body.nickname || typeof body.nickname !== 'string') {
      ctx.status = 400
      ctx.body = { status: 'error', message: '닉네임은 필수입니다' }
      return
    }

    const scoreRecord = {
      nickname: body.nickname,
      bestFloor: parseInt(body.bestFloor) || 0,
      maxEnhanceLevel: parseInt(body.maxEnhanceLevel) || 0,
      bestItemName: body.bestItemName || '',
      bestItemTier: body.bestItemTier || '',
      bestItemPower: parseInt(body.bestItemPower) || 0,
      updatedAt: new Date().toISOString()
    }

    // 기존 기록 확인
    const existingIndex = leaderboard.findIndex(entry => entry.nickname === scoreRecord.nickname)

    if (existingIndex >= 0) {
      // 기록 갱신 로직: 더 좋은 기록만 업데이트
      const existing = leaderboard[existingIndex]

      const isBetter =
        scoreRecord.bestFloor > existing.bestFloor ||
        (scoreRecord.bestFloor === existing.bestFloor &&
         scoreRecord.maxEnhanceLevel > existing.maxEnhanceLevel) ||
        (scoreRecord.bestFloor === existing.bestFloor &&
         scoreRecord.maxEnhanceLevel === existing.maxEnhanceLevel &&
         scoreRecord.bestItemPower > existing.bestItemPower)

      if (isBetter) {
        leaderboard[existingIndex] = scoreRecord
      }
    } else {
      // 새 기록 생성
      leaderboard.push(scoreRecord)
    }

    ctx.status = 200
    ctx.body = { status: 'ok' }
  } catch (error) {
    console.error('Error in /score:', error)
    ctx.status = 500
    ctx.body = { status: 'error', message: error.message }
  }
})

// 리더보드 조회
router.get('/list', async (ctx) => {
  try {
    const limit = parseInt(ctx.query.limit) || 20

    // 정렬: bestFloor 내림차순 → maxEnhanceLevel 내림차순 → bestItemPower 내림차순
    const sorted = [...leaderboard].sort((a, b) => {
      if (b.bestFloor !== a.bestFloor) {
        return b.bestFloor - a.bestFloor
      }
      if (b.maxEnhanceLevel !== a.maxEnhanceLevel) {
        return b.maxEnhanceLevel - a.maxEnhanceLevel
      }
      return b.bestItemPower - a.bestItemPower
    })

    const entries = sorted.slice(0, limit).map((entry, index) => ({
      rank: index + 1,
      nickname: entry.nickname,
      bestFloor: entry.bestFloor,
      maxEnhanceLevel: entry.maxEnhanceLevel,
      bestItemName: entry.bestItemName,
      bestItemTier: entry.bestItemTier,
      bestItemPower: entry.bestItemPower,
      updatedAt: entry.updatedAt
    }))

    ctx.status = 200
    ctx.body = { entries }
  } catch (error) {
    console.error('Error in /list:', error)
    ctx.status = 500
    ctx.body = { status: 'error', message: error.message }
  }
})

// 리더보드 초기화 (송년회 끝나거나 테스트용)
router.post('/reset', async (ctx) => {
  try {
    leaderboard.length = 0
    ctx.status = 200
    ctx.body = { status: 'ok', message: '리더보드가 초기화되었습니다' }
  } catch (error) {
    console.error('Error in /reset:', error)
    ctx.status = 500
    ctx.body = { status: 'error', message: error.message }
  }
})

// 헬스체크 (배포 확인용)
router.get('/health', async (ctx) => {
  ctx.status = 200
  ctx.body = { status: 'ok' }
})

module.exports = router
