<template>
  <div class="leaderboard-panel">
    <div class="leaderboard-header">
      <h3>🏆 실시간 랭킹</h3>
      <span class="last-updated">{{ lastUpdated }}</span>
    </div>

    <div v-if="isLoading" class="loading">
      로딩 중...
    </div>

    <div v-else-if="leaderboardEntries.length === 0" class="empty">
      랭킹 데이터가 없습니다.
    </div>

    <table v-else class="leaderboard-table">
      <thead>
        <tr>
          <th class="rank">순위</th>
          <th class="nickname">닉네임</th>
          <th class="floor">최고 층수</th>
          <th class="enhance">강화</th>
          <th class="item">대표 장비</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(entry, index) in leaderboardEntries" :key="entry.nickname" :class="{ 'top-3': index < 3 }">
          <td class="rank">
            <span class="medal" v-if="index === 0">🥇</span>
            <span class="medal" v-else-if="index === 1">🥈</span>
            <span class="medal" v-else-if="index === 2">🥉</span>
            <span v-else>{{ entry.rank }}</span>
          </td>
          <td class="nickname">{{ entry.nickname }}</td>
          <td class="floor">{{ entry.bestFloor }}</td>
          <td class="enhance">+{{ entry.maxEnhanceLevel }}</td>
          <td class="item">
            <span :class="`tier-${entry.bestItemTier}`">{{ entry.bestItemName }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { fetchLeaderboard, checkBackendHealth } from '@/api/leaderboard'

export default {
  name: 'LeaderboardPanel',
  data() {
    return {
      leaderboardEntries: [],
      isLoading: true,
      lastUpdated: '업데이트 중...',
      pollingInterval: null,
      backendHealthy: false
    }
  },
  mounted() {
    // 마운트 시 초기 로드
    this.loadLeaderboard()

    // 배경에서 10초마다 업데이트
    this.pollingInterval = setInterval(() => {
      this.loadLeaderboard()
    }, 10000) // 10초마다 폴링

    // 컴포넌트 언마운트 시 폴링 종료
    this.$once('hook:beforeDestroy', () => {
      if (this.pollingInterval) {
        clearInterval(this.pollingInterval)
      }
    })
  },
  beforeDestroy() {
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval)
    }
  },
  methods: {
    async loadLeaderboard() {
      // 백엔드 헬스체크
      this.backendHealthy = await checkBackendHealth()

      if (!this.backendHealthy) {
        console.warn('[Leaderboard] Backend is not available')
        this.lastUpdated = '백엔드 연결 불가'
        return
      }

      try {
        this.isLoading = true
        const entries = await fetchLeaderboard(10)
        this.leaderboardEntries = entries
        this.lastUpdated = new Date().toLocaleTimeString('ko-KR')
      } catch (error) {
        console.error('[Leaderboard] Error loading data:', error)
        this.lastUpdated = '오류 발생'
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.leaderboard-panel {
  background: rgba(0, 0, 0, 0.7);
  border: 2px solid #ffd700;
  border-radius: 8px;
  padding: 16px;
  min-width: 320px;
  max-width: 500px;
  color: #fff;
  font-family: 'Arial', sans-serif;

  .leaderboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    border-bottom: 2px solid #ffd700;
    padding-bottom: 8px;

    h3 {
      margin: 0;
      font-size: 18px;
      font-weight: bold;
      color: #ffd700;
    }

    .last-updated {
      font-size: 12px;
      color: #aaa;
    }
  }

  .loading,
  .empty {
    text-align: center;
    padding: 20px;
    color: #aaa;
    font-size: 14px;
  }

  .leaderboard-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;

    thead {
      background: rgba(255, 215, 0, 0.1);
      color: #ffd700;

      th {
        padding: 8px 4px;
        text-align: left;
        font-weight: bold;
        border-bottom: 1px solid #ffd700;

        &.rank {
          width: 40px;
          text-align: center;
        }

        &.nickname {
          width: 80px;
        }

        &.floor {
          width: 60px;
          text-align: center;
        }

        &.enhance {
          width: 50px;
          text-align: center;
        }

        &.item {
          flex: 1;
        }
      }
    }

    tbody {
      tr {
        border-bottom: 1px solid rgba(255, 215, 0, 0.2);
        transition: background-color 0.2s;

        &:hover {
          background: rgba(255, 215, 0, 0.05);
        }

        &.top-3 {
          background: rgba(255, 215, 0, 0.08);
          font-weight: bold;
          color: #ffd700;
        }

        td {
          padding: 8px 4px;
          text-align: left;

          &.rank {
            text-align: center;
            font-weight: bold;

            .medal {
              font-size: 16px;
            }
          }

          &.floor {
            text-align: center;
          }

          &.enhance {
            text-align: center;
          }

          &.item {
            .tier-일반 {
              color: #999;
            }

            .tier-희귀 {
              color: #00ff00;
            }

            .tier-영웅 {
              color: #0099ff;
            }

            .tier-전설 {
              color: #ff6600;
            }
          }
        }
      }
    }
  }
}

// 모바일 반응형
@media (max-width: 768px) {
  .leaderboard-panel {
    max-width: 100%;

    .leaderboard-table {
      font-size: 11px;

      thead th {
        padding: 6px 2px;
      }

      tbody td {
        padding: 6px 2px;
      }
    }
  }
}
</style>
