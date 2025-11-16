<template>
  <div class="character-name-modal-overlay" v-if="show">
    <div class="character-name-modal">
      <div class="modal-header">
        <h2>용사의 이름을 입력하세요</h2>
      </div>
      <div class="modal-body">
        <input
          type="text"
          v-model="characterName"
          placeholder="캐릭터 이름 (2-12자)"
          maxlength="12"
          @keyup.enter="confirmName"
          ref="nameInput"
        />
        <div class="error-message" v-if="errorMessage">{{ errorMessage }}</div>
        <div class="info-message">
          <p>• 2-12자 사이로 입력해주세요</p>
          <p>• 한글, 영문, 숫자 사용 가능</p>
          <p>• 입력한 이름으로 랭킹에 표시됩니다</p>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-confirm" @click="confirmName" :disabled="!isValidName">시작하기</button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'CharacterNameModal',
  props: {
    show: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      characterName: '',
      errorMessage: ''
    }
  },
  computed: {
    isValidName() {
      const name = this.characterName.trim()
      return name.length >= 2 && name.length <= 12
    }
  },
  watch: {
    show(val) {
      if (val) {
        this.$nextTick(() => {
          if (this.$refs.nameInput) {
            this.$refs.nameInput.focus()
          }
        })
      }
    },
    characterName() {
      this.errorMessage = ''
    }
  },
  methods: {
    async confirmName() {
      if (!this.isValidName) {
        this.errorMessage = '이름은 2-12자 사이로 입력해주세요'
        return
      }

      const name = this.characterName.trim()

      // 특수문자 제거 (한글, 영문, 숫자만 허용)
      const validName = /^[가-힣a-zA-Z0-9]+$/.test(name)
      if (!validName) {
        this.errorMessage = '한글, 영문, 숫자만 사용 가능합니다'
        return
      }

      try {
        // 백엔드 API 호출
        const response = await axios.post('http://localhost:3001/api/character/create', { name })

        if (response.data.status === 'ok') {
          // 로컬스토리지에 저장
          localStorage.setItem('characterName', name)

          // Vuex store에 저장
          this.$store.commit('set_player_nickname', name)

          // 모달 닫기
          this.$emit('confirm', name)
        } else {
          this.errorMessage = response.data.message || '캐릭터 생성 중 오류가 발생했습니다'
        }
      } catch (error) {
        console.error('캐릭터 생성 오류:', error)
        this.errorMessage = (error.response && error.response.data && error.response.data.message) || '서버 연결에 실패했습니다'
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.character-name-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10001;
}

.character-name-modal {
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  border: 2px solid #ffd700;
  border-radius: 0.08rem;
  padding: 0;
  width: 90%;
  max-width: 3.5rem;
  box-shadow: 0 0 0.2rem rgba(255, 215, 0, 0.3);
}

.modal-header {
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  padding: 0.12rem;
  border-radius: 0.06rem 0.06rem 0 0;

  h2 {
    margin: 0;
    color: #1a1a1a;
    font-size: 0.16rem;
    font-weight: bold;
    text-align: center;
    text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.5);
  }
}

.modal-body {
  padding: 0.15rem 0.12rem;

  input {
    width: 100%;
    padding: 0.08rem 0.1rem;
    font-size: 0.14rem;
    border: 1px solid #555;
    border-radius: 0.04rem;
    background: #0a0a0a;
    color: #fff;
    text-align: center;
    transition: all 0.3s;

    &:focus {
      outline: none;
      border-color: #ffd700;
      box-shadow: 0 0 0.08rem rgba(255, 215, 0, 0.3);
    }

    &::placeholder {
      color: #666;
    }
  }

  .error-message {
    margin-top: 0.08rem;
    color: #ff4444;
    font-size: 0.12rem;
    text-align: center;
  }

  .info-message {
    margin-top: 0.12rem;
    padding: 0.08rem;
    background: rgba(255, 215, 0, 0.1);
    border-left: 2px solid #ffd700;
    border-radius: 0.02rem;

    p {
      margin: 0.03rem 0;
      color: #ccc;
      font-size: 0.11rem;
      line-height: 1.4;
    }
  }
}

.modal-footer {
  padding: 0 0.12rem 0.12rem;

  .btn-confirm {
    width: 100%;
    padding: 0.1rem;
    font-size: 0.14rem;
    font-weight: bold;
    color: #1a1a1a;
    background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
    border: none;
    border-radius: 0.04rem;
    cursor: pointer;
    transition: all 0.3s;

    &:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 0.02rem 0.1rem rgba(255, 215, 0, 0.5);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
}

// 모바일 최적화
@media (max-width: 768px) {
  .character-name-modal {
    width: 85%;
    max-width: 3rem;
  }

  .modal-header h2 {
    font-size: 0.14rem;
    padding: 0.05rem 0;
  }

  .modal-body {
    padding: 0.12rem 0.1rem;

    input {
      font-size: 0.13rem;
      padding: 0.08rem;
    }

    .info-message p {
      font-size: 0.10rem;
    }
  }

  .modal-footer .btn-confirm {
    font-size: 0.13rem;
    padding: 0.09rem;
  }
}
</style>
