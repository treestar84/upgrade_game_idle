/**
 * 이벤트 모드 밸런스 설정
 * 송년회 2시간 동안 "엄청 성장했다" 체감을 주는 상수들
 */

export const EVENT_BALANCE = {
  // 이벤트 모드 활성화 여부
  ENABLED: true,

  // 골드 획득 배수 (기본: 1배)
  GOLD_MULTIPLIER: 8,

  // 경험치 획득 배수 (기본: 1배)
  EXP_MULTIPLIER: 5,

  // 드랍율 배수 (기본: 1배)
  DROP_RATE_MULTIPLIER: 1.5,

  // 유니크/전설 장비 드랍 확률 (기본: 0.02 = 2%)
  UNIQUE_DROP_RATE: 0.12, // 12%

  // 강화 성공률 (구간별)
  // 기본 게임에서는 훨씬 낮음
  ENHANCE_SUCCESS_RATE: {
    '1-10': 0.95,    // 95% (거의 성공)
    '11-15': 0.75,   // 75% (높은 확률)
    '16-20': 0.45,   // 45% (중간)
    '21-30': 0.25,   // 25% (낮음)
    '31+': 0.10      // 10% (매우 낮음)
  },

  // 언락 레벨 (기본 게임보다 앞당김)
  UNLOCK: {
    ENDLESS_DUNGEON_LEVEL: 30,  // 무한 던전
    REBIRTH_LEVEL: 40             // 환생(전생)
  },

  // 초기 설정 조정
  INITIAL_SETTINGS: {
    // 초기 캐릭터 레벨 (선택)
    STARTING_LEVEL: 1,

    // 초기 골드 (선택)
    STARTING_GOLD: 5000
  }
}

/**
 * 현재 활성화된 밸런스 설정 반환
 * EVENT_BALANCE가 ENABLED가 아니면 원작 밸런스 반환
 */
export function getBalanceConfig() {
  if (EVENT_BALANCE.ENABLED) {
    return EVENT_BALANCE
  }

  // 기본 밸런스 (원작)
  return {
    GOLD_MULTIPLIER: 1,
    EXP_MULTIPLIER: 1,
    DROP_RATE_MULTIPLIER: 1,
    UNIQUE_DROP_RATE: 0.02,
    ENHANCE_SUCCESS_RATE: {
      '1-10': 0.90,
      '11-15': 0.70,
      '16-20': 0.40,
      '21-30': 0.20,
      '31+': 0.05
    },
    UNLOCK: {
      ENDLESS_DUNGEON_LEVEL: 50,
      REBIRTH_LEVEL: 60
    }
  }
}

/**
 * 강화 성공률 조회 (강화 단계별)
 * @param {number} enhanceLevel - 강화 단계
 * @returns {number} 성공률 (0~1)
 */
export function getEnhanceSuccessRate(enhanceLevel) {
  const config = getBalanceConfig()
  const rates = config.ENHANCE_SUCCESS_RATE

  if (enhanceLevel <= 10) return rates['1-10']
  if (enhanceLevel <= 15) return rates['11-15']
  if (enhanceLevel <= 20) return rates['16-20']
  if (enhanceLevel <= 30) return rates['21-30']
  return rates['31+']
}

/**
 * 골드 획득 계산
 * @param {number} baseGold - 기본 골드
 * @returns {number} 조정된 골드
 */
export function calculateGold(baseGold) {
  const config = getBalanceConfig()
  return Math.floor(baseGold * config.GOLD_MULTIPLIER)
}

/**
 * 경험치 획득 계산
 * @param {number} baseExp - 기본 경험치
 * @returns {number} 조정된 경험치
 */
export function calculateExp(baseExp) {
  const config = getBalanceConfig()
  return Math.floor(baseExp * config.EXP_MULTIPLIER)
}

/**
 * 드랍 확률 계산
 * @param {number} baseDropRate - 기본 드랍률 (0~1)
 * @returns {number} 조정된 드랍률 (0~1, 최대 1)
 */
export function calculateDropRate(baseDropRate) {
  const config = getBalanceConfig()
  return Math.min(baseDropRate * config.DROP_RATE_MULTIPLIER, 1)
}

/**
 * 유니크 장비 드랍 확률 조회
 * @returns {number} 유니크 장비 드랍률 (0~1)
 */
export function getUniqueDropRate() {
  const config = getBalanceConfig()
  return config.UNIQUE_DROP_RATE
}
