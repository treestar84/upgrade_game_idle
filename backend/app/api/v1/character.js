const Router = require('koa-router')
const router = new Router({
  prefix: '/api/character'
})

// 메모리 기반 캐릭터 저장소 (리더보드와 별도)
const characters = new Map() // key: characterName, value: character data

// 캐릭터 생성 또는 로그인
router.post('/create', async (ctx) => {
  try {
    const { name } = ctx.request.body

    // 이름 검증
    if (!name || typeof name !== 'string') {
      ctx.status = 400
      ctx.body = { status: 'error', message: '캐릭터 이름을 입력해주세요' }
      return
    }

    const trimmedName = name.trim()

    if (trimmedName.length < 2 || trimmedName.length > 12) {
      ctx.status = 400
      ctx.body = { status: 'error', message: '이름은 2-12자 사이로 입력해주세요' }
      return
    }

    // 한글, 영문, 숫자만 허용
    const validName = /^[가-힣a-zA-Z0-9]+$/.test(trimmedName)
    if (!validName) {
      ctx.status = 400
      ctx.body = { status: 'error', message: '한글, 영문, 숫자만 사용 가능합니다' }
      return
    }

    // 기존 캐릭터 확인
    if (characters.has(trimmedName)) {
      const existingCharacter = characters.get(trimmedName)
      ctx.status = 200
      ctx.body = {
        status: 'ok',
        message: '기존 캐릭터로 로그인됩니다',
        isNew: false,
        character: existingCharacter
      }
      return
    }

    // 새 캐릭터 생성
    const newCharacter = {
      name: trimmedName,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      stats: {
        level: 1,
        reincarnationCount: 0,
        bestFloor: 0,
        totalPlayTime: 0
      }
    }

    characters.set(trimmedName, newCharacter)

    ctx.status = 200
    ctx.body = {
      status: 'ok',
      message: '캐릭터가 생성되었습니다',
      isNew: true,
      character: newCharacter
    }
  } catch (error) {
    console.error('Error in /create:', error)
    ctx.status = 500
    ctx.body = { status: 'error', message: error.message }
  }
})

// 캐릭터 정보 조회
router.get('/info/:name', async (ctx) => {
  try {
    const { name } = ctx.params

    if (!characters.has(name)) {
      ctx.status = 404
      ctx.body = { status: 'error', message: '캐릭터를 찾을 수 없습니다' }
      return
    }

    const character = characters.get(name)

    // 마지막 로그인 시간 업데이트
    character.lastLoginAt = new Date().toISOString()
    characters.set(name, character)

    ctx.status = 200
    ctx.body = { status: 'ok', character }
  } catch (error) {
    console.error('Error in /info:', error)
    ctx.status = 500
    ctx.body = { status: 'error', message: error.message }
  }
})

// 캐릭터 통계 업데이트
router.post('/update-stats', async (ctx) => {
  try {
    const { name, stats } = ctx.request.body

    if (!name || !stats) {
      ctx.status = 400
      ctx.body = { status: 'error', message: '필수 정보가 누락되었습니다' }
      return
    }

    if (!characters.has(name)) {
      ctx.status = 404
      ctx.body = { status: 'error', message: '캐릭터를 찾을 수 없습니다' }
      return
    }

    const character = characters.get(name)
    character.stats = {
      ...character.stats,
      ...stats
    }
    character.lastLoginAt = new Date().toISOString()
    characters.set(name, character)

    ctx.status = 200
    ctx.body = { status: 'ok', character }
  } catch (error) {
    console.error('Error in /update-stats:', error)
    ctx.status = 500
    ctx.body = { status: 'error', message: error.message }
  }
})

// 전체 캐릭터 목록 (관리용)
router.get('/list', async (ctx) => {
  try {
    const characterList = Array.from(characters.values())
    ctx.status = 200
    ctx.body = {
      status: 'ok',
      count: characterList.length,
      characters: characterList
    }
  } catch (error) {
    console.error('Error in /list:', error)
    ctx.status = 500
    ctx.body = { status: 'error', message: error.message }
  }
})

// 헬스체크
router.get('/health', async (ctx) => {
  ctx.status = 200
  ctx.body = {
    status: 'ok',
    characterCount: characters.size
  }
})

module.exports = router
