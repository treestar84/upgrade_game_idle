/**
 * Leaderboard API 모듈
 * 백엔드 게임 서버와 연동하는 랭킹 데이터 관련 함수
 */

const BACKEND_URL = process.env.VUE_APP_BACKEND_URL || 'http://localhost:3000'

/**
 * 점수 데이터 제출
 * @param {Object} record - 점수 기록
 * @param {string} record.nickname - 플레이어 닉네임
 * @param {number} record.bestFloor - 최고 던전 층수
 * @param {number} record.maxEnhanceLevel - 최고 강화 단계
 * @param {string} record.bestItemName - 대표 장비 이름
 * @param {string} record.bestItemTier - 장비 등급
 * @param {number} record.bestItemPower - 장비 전투력
 * @returns {Promise} API 응답
 */
export async function submitScore(record) {
  try {
    const response = await fetch(`${BACKEND_URL}/api/leaderboard/score`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(record)
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('[Leaderboard] Score submitted successfully:', data)
    return data
  } catch (error) {
    console.error('[Leaderboard] Error submitting score:', error)
    // 게임 진행에 영향을 주지 않도록 오류만 로그
    return null
  }
}

/**
 * 리더보드 조회
 * @param {number} limit - 조회할 랭킹 수 (기본: 20)
 * @returns {Promise<Array>} 랭킹 엔트리 배열
 */
export async function fetchLeaderboard(limit = 20) {
  try {
    const response = await fetch(`${BACKEND_URL}/api/leaderboard/list?limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('[Leaderboard] Fetched successfully:', data)
    return data.entries || []
  } catch (error) {
    console.error('[Leaderboard] Error fetching leaderboard:', error)
    return []
  }
}

/**
 * 리더보드 초기화 (테스트 또는 송년회 끝날 때 사용)
 * @returns {Promise} API 응답
 */
export async function resetLeaderboard() {
  try {
    const response = await fetch(`${BACKEND_URL}/api/leaderboard/reset`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('[Leaderboard] Reset successfully:', data)
    return data
  } catch (error) {
    console.error('[Leaderboard] Error resetting leaderboard:', error)
    return null
  }
}

/**
 * 백엔드 헬스체크
 * @returns {Promise<boolean>} 서버 정상 여부
 */
export async function checkBackendHealth() {
  try {
    const response = await fetch(`${BACKEND_URL}/api/leaderboard/health`, {
      method: 'GET'
    })
    return response.ok
  } catch (error) {
    console.error('[Leaderboard] Backend health check failed:', error)
    return false
  }
}
