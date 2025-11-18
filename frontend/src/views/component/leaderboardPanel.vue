<template>
  <div class="leaderboard-panel" v-if="show">
    <div class="panel-overlay" @click="closePanel"></div>
    <div class="panel-content">
      <div class="panel-header">
        <h2>전체 랭킹</h2>
        <i class="close" @click="closePanel">✕</i>
      </div>
      <div class="panel-body">
        <div class="loading" v-if="loading">로딩 중...</div>
        <div class="error" v-else-if="error">{{ error }}</div>
        <div class="ranking-list" v-else>
          <div class="ranking-header">
            <span class="rank-col">순위</span>
            <span class="name-col">이름</span>
            <span class="floor-col">최고층</span>
            <span class="enhance-col">강화+</span>
            <span class="power-col">전투력</span>
          </div>
          <div class="ranking-item" v-for="entry in entries" :key="entry.rank" :class="{ 'my-rank': entry.nickname === currentNickname }">
            <span class="rank-col" :class="getRankClass(entry.rank)">{{ entry.rank }}</span>
            <span class="name-col">{{ entry.nickname }}</span>
            <span class="floor-col">{{ entry.bestFloor }}F</span>
            <span class="enhance-col">+{{ entry.maxEnhanceLevel }}</span>
            <span class="power-col">{{ formatNumber(entry.bestItemPower) }}</span>
          </div>
          <div class="no-data" v-if="entries.length === 0">
            아직 랭킹 정보가 없습니다
          </div>
        </div>
      </div>
      <div class="panel-footer">
        <button @click="refreshRanking">새로고침</button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'LeaderboardPanel',
  props: {
    show: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      loading: false,
      error: '',
      entries: []
    }
  },
  computed: {
    currentNickname() {
      return this.$store.state.currentRecord.nickname
    }
  },
  watch: {
    show(val) {
      if (val) {
        this.loadRanking()
      }
    }
  },
  methods: {
    async loadRanking() {
      this.loading = true
      this.error = ''
      try {
        const response = await axios.get('http://localhost:3001/api/leaderboard/list?limit=20')
        this.entries = response.data.entries || []
      } catch (err) {
        console.error('랭킹 로드 오류:', err)
        this.error = '랭킹 정보를 불러오는데 실패했습니다'
      } finally {
        this.loading = false
      }
    },
    refreshRanking() {
      this.loadRanking()
    },
    closePanel() {
      this.$emit('close')
    },
    getRankClass(rank) {
      if (rank === 1) return 'rank-1'
      if (rank === 2) return 'rank-2'
      if (rank === 3) return 'rank-3'
      return ''
    },
    formatNumber(num) {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M'
      }
      if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K'
      }
      return num
    }
  }
}
</script>

<style lang="scss" scoped>
.leaderboard-panel {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
}

.panel-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
}

.panel-content {
  position: relative;
  width: 90%;
  max-width: 6rem;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  border: 2px solid #ffd700;
  border-radius: 0.08rem;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
}

.panel-header {
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  padding: 0.12rem 0.15rem;
  border-radius: 0.06rem 0.06rem 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;

  h2 {
    margin: 0;
    color: #1a1a1a;
    font-size: 0.18rem;
    font-weight: bold;
  }

  .close {
    cursor: pointer;
    font-size: 0.2rem;
    color: #1a1a1a;
    font-weight: bold;
    line-height: 1;

    &:hover {
      color: #ff0000;
    }
  }
}

.panel-body {
  flex: 1;
  overflow-y: auto;
  padding: 0.15rem;
}

.loading, .error, .no-data {
  text-align: center;
  padding: 0.3rem;
  color: #ccc;
  font-size: 0.14rem;
}

.error {
  color: #ff4444;
}

.ranking-list {
  .ranking-header {
    display: flex;
    padding: 0.08rem 0.1rem;
    background: rgba(255, 215, 0, 0.2);
    border-radius: 0.04rem;
    margin-bottom: 0.08rem;
    font-size: 0.12rem;
    font-weight: bold;
    color: #ffd700;
  }

  .ranking-item {
    display: flex;
    padding: 0.08rem 0.1rem;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 0.04rem;
    margin-bottom: 0.05rem;
    font-size: 0.13rem;
    color: #fff;
    transition: all 0.2s;

    &:hover {
      background: rgba(255, 215, 0, 0.1);
    }

    &.my-rank {
      background: rgba(0, 255, 100, 0.15);
      border: 1px solid #00ff64;
    }
  }

  .rank-col {
    width: 0.5rem;
    text-align: center;
    font-weight: bold;

    &.rank-1 {
      color: #ffd700;
    }
    &.rank-2 {
      color: #c0c0c0;
    }
    &.rank-3 {
      color: #cd7f32;
    }
  }

  .name-col {
    flex: 1;
    min-width: 1rem;
  }

  .floor-col {
    width: 0.6rem;
    text-align: center;
  }

  .enhance-col {
    width: 0.5rem;
    text-align: center;
  }

  .power-col {
    width: 0.7rem;
    text-align: right;
  }
}

.panel-footer {
  padding: 0.12rem 0.15rem;
  border-top: 1px solid rgba(255, 215, 0, 0.3);
  display: flex;
  justify-content: center;

  button {
    padding: 0.08rem 0.2rem;
    font-size: 0.13rem;
    background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
    color: #1a1a1a;
    border: none;
    border-radius: 0.04rem;
    cursor: pointer;
    font-weight: bold;
    transition: all 0.2s;

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 0.02rem 0.08rem rgba(255, 215, 0, 0.5);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

// 모바일 최적화
@media (max-width: 768px) {
  .panel-content {
    width: 95%;
    max-width: none;
  }

  .ranking-list {
    .ranking-header,
    .ranking-item {
      font-size: 0.11rem;
    }

    .rank-col {
      width: 0.4rem;
    }

    .floor-col {
      width: 0.5rem;
    }

    .enhance-col {
      width: 0.4rem;
    }

    .power-col {
      width: 0.6rem;
    }
  }
}
</style>
