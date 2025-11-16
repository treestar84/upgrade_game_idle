<template>
  <div class="extras">
    <!-- <a class="github" target="_blank" @click="navToGithub" title="소스 코드" src="https://github.com/Couy69/vue-idle-game"></a> -->
    <div class="update-info" @click="drawerOpen" type="primary">
      <img src="../../assets/icons/menu/extras.png" alt="">
      <span>업데이트 노트</span>
      <i class="new" v-if="!checkedUpdateInfo"></i>
    </div>
    <transition name="fade">
      <div class="drawer-update" v-if="showExtrasInfo">
        <i class="close" @click="closePanel"></i>
        <div class="scroll">
          <div class="info" v-for="(item,index) in update" :key="index">
            <h1> {{item.title}}</h1>
            <span v-if="item.desc"> {{item.desc}}</span>
            <h2 class="vision" v-for="(v) in item.vision" :key="v.id" v-if="item.vision">{{v.vision}}:<a :href="v.href" target="_blank"> {{v.href}}</a></h2>
            <h2 v-if="item.adjust">기능 조정</h2>
            <p v-for="(v) in item.adjust" :key="v.id">{{v}}</p>
            <h2 v-if="item.majorization">최적화</h2>
            <p v-for="(v) in item.majorization" :key="v.id">{{v}}</p>
            <h2 v-if="item.bug">버그 수정</h2>
            <p v-for="(v) in item.bug" :key="v.id">{{v}}</p>
          </div>
        </div>

        <div class="footer">
          <div class="footer-github">
            <a class="github" target="_blank" @click="navToGithub" title="소스 코드" src="https://github.com/Couy69/vue-idle-game">
            </a>
            <span>제작에 힘이 됩니다, 스타 한 번 부탁드려요!</span>

          </div>
          <div class="footer-suggest">
            <div>
              <textarea placeholder="버그를 발견했나요? 제안이 있다면 자유롭게 적어 주세요." @keydown="eastereEgg1($event)" v-model="suggest" />
              </div>
            <div>
              <input type="text" v-model="name" placeholder="닉네임을 입력해 주세요.">
              <div class="button" @click="submitSuggest()">제출</div>
            </div>
          </div>
          
          
        </div>
      </div>
    </transition>

  </div>
</template>
<script>
import { assist } from '../../assets/js/assist';
export default {
  name: "extras",
  mixins: [assist],
  data() {
    return {
      checkedUpdateInfo: false,
      showExtrasInfo: false,
      name: '',
      suggest: '',
      disabled: false,
      keyCode: [38, 38, 40, 40, 37, 39, 37, 39, 66, 65, 66, 65],
      reKeyCode: [],
      update: [
        {
          title: '이전 버전 기록',
          vision: [{
            vision: '테스트 서버',
            href: 'http://couy.xyz/rpg'
          }, {
            vision: '1.2.2',
            href: 'http://couy.xyz/v1.2.2'
          }],
          desc: '- 이전 버전을 보관하고 있어 저장 데이터를 불러와 옛 버전에서 플레이할 수 있습니다. 단, 테스트 서버는 완전한 플레이를 보장하지 않습니다.',
        },
        {
          title: '2021-1-15 (1.3.3)',
          adjust: [
            '- 강화 시 증가하는 기본 능력치를 소폭 상향했습니다.',
            '- 상점에서 독특 등급 장비가 등장하면 알림을 표시합니다.',
            '- 몬스터 처치 시 획득하는 골드를 조금 늘렸습니다.',
            '- +13 강화 특수 효과를 추가했습니다.',
          ],
          bug: [
            '- 수정 완료: 특정 상황에서 무한 도전 성공 후 체력이 가득 회복되지 않던 문제.',
          ]
        },
        {
          title: '2020-12-11 (1.3.2)',
          desc: '- UI 표시 문제는 다음 버전에서 해결할 예정입니다. 지금은 사이버펑크 2077에 빠져 있답니다.',
          adjust: [
            '- 상점에서 등장하는 장비 레벨 상한을 제거해 플레이어 레벨과 함께 변화합니다.',
            '- 막기 확률(%) 옵션을 추가했습니다.',
          ],
          bug: [
            '- 수정 완료: 무한 층수와 플레이어 레벨 값이 음수로 표시되던 문제(제보: Tianhu, Jiji Ji).',
            '- 수정 완료: 무한 모드에서 반복 도전을 켜면 어려움/매우 어려움 던전도 반복 공략되던 문제(제보: konoha, GamePlayer).'
          ]
        },
        {
          title: '2020-12-09 (1.3.1)',
          desc: '- 버그를 제보하실 때는 상황을 자세히 적어주시면 감사하겠습니다 😄',
          adjust: [
            '- 무한 난이도: 기존 층수*10 기준을 층수*5 기준으로 완화했습니다.',
          ],
          majorization: [
            '- 골드 획득량을 약간 상향했습니다.',
            '- 자동 강화에 추가 비용이 들지 않도록 수정하여 수동 강화와 동일하게 만들었습니다.',
            '- 퍼센트 옵션의 성장 곡선을 조정해 초반 낮은 레벨에서도 더 높은 수치를 얻을 수 있게 했습니다.',
            '- 방어 옵션이 붙은 일부 장비 능력치를 상향했습니다.',
          ],
          bug: [
            '- 수정 완료: 장비 강화 후 막기 수치가 예상보다 낮게 계산되던 문제.',
          ]
        },
        {
          title: '2020-12-08 (1.3.0)',
          desc: '- 버그나 밸런스 문제가 보이면 언제든지 제보해 주세요.',
          adjust: [
            '- 캐릭터 환생 기능을 추가했습니다. 환생 시 환생 포인트를 얻어 기본 능력치를 강화할 수 있습니다.',
            '- 던전 새로고침 규칙을 변경했습니다. 이제 플레이어 레벨에 맞춰 던전이 새로고침되며 메뉴의 새로고침 버튼(쿨타임 30초)으로 갱신합니다.',
            '- 던전이 고정 수치가 아닌 랜덤 속성으로 생성되어 난이도와 골드 보상이 증가했습니다.',
            '- 장신구 슬롯을 반지와 목걸이로 분리하고 새로운 목걸이 장비를 추가했습니다.',
            '- 무한 도전에서 현재 층수를 초기화할 수 있게 했습니다.',
            '- 막기 속성 옵션을 추가했습니다.',
            '- 방어력 계산식을 조정하여 최대 피해 감소를 100%에서 95%로 낮췄습니다.',
          ],
          majorization: [
            '- 새로운 서체를 적용했습니다.',
            '- 재주조 시 현재 옵션의 품질 등급을 표시해 최적 옵션인지 판별하기 쉽도록 했습니다.',
          ],
          bug: [
            '- 백그라운드에서 던전을 실패했을 때 자동 회복이 동작하지 않던 문제를 수정했습니다.',
            '- 자동 판매 가격이 기대보다 낮게 책정되던 문제를 수정했습니다.',
          ]
        },
        {
          title: '2020-11-30 (1.2.2)',
          desc: '- 이번에는 소소한 편의 개선 위주입니다.',
          adjust: [
            '- 자동 강화 기능을 지원합니다. 강화 화면에서 목표 레벨을 지정하면 되며 비용은 기존의 두 배입니다.',
            '- 우하단의 저장 삭제 버튼으로 게임을 초기화할 수 있으니 실행 전 꼭 백업하세요.',
            '- 가방에서 자동 판매 대상 장비 등급을 설정할 수 있게 했습니다(제보: Zhizhuo).',
          ],
          majorization: [
            '- 모바일 화면 배치를 조정했습니다. 생각보다 모바일 이용자가 많네요.',
          ],
          bug: [
            '- 수동으로 도전을 종료할 때 발생하던 오류를 수정했습니다.',
          ]
        },
        {
          title: '2020-11-26 (1.2.1)',
          desc: '- 이제 업데이트 공지 아래에서 바로 의견이나 버그를 남길 수 있습니다.',
          adjust: [
            '- 상점에서 골드로 새로고침할 수 있습니다.',
            '- 무한 도전에 자동 반복 기능을 추가했습니다.',
          ],
          majorization: [
            '- 강화 후 게임이 자동으로 저장됩니다.',
            '- 던전 난이도를 계속 보강했습니다.',
            '- 장비 수치를 전반적으로 조정했습니다.',
          ],
        },
        {
          title: '2020-11-25 (1.2.0)',
          desc: '- 오랜만의 대규모 업데이트입니다. 변경 사항이 많습니다.',
          adjust: [
            '- 저장 파일 가져오기/내보내기 기능을 추가했습니다. 가방 장비가 많으면 데이터가 길어지니 내보내기 전에 정리해 주세요.',
            '- 자동 판매 기능을 추가했습니다. 가방에서 켜면 영웅 등급 미만의 장비를 자동으로 판매합니다.',
            '- 장비 강화와 옵션 재주조 기능을 추가했습니다(골드 소모).',
            '- 독특 등급 방어구 및 장신구를 추가했습니다.',
          ],
          majorization: [
            '- 던전 강도를 전반적으로 강화했습니다(초반은 변화가 거의 없고, 100레벨 기준 약 5배 상향, 선형 스케일).',
            '- 여러 애니메이션을 추가했습니다.',
            '- 장비 수치를 전반적으로 조정했습니다.',
            '- 독특 장비 드롭률을 4%로 변경하고, 상점에서도 낮은 확률로 등장합니다.',
            '- 장비 판매 골드를 세 배 상향하고 고레벨 던전 골드 보상을 늘렸습니다.'
          ],
          bug: [
            '- 자동 판매가 가방의 다른 장비까지 판매하던 문제를 수정했습니다.',
          ]
        }, {
          title: '2020-11-09 (1.1.1)',
          adjust: [
            '- 모바일 환경을 지원했습니다.',
          ],
        },
        {
          title: '2020-11-06 (1.1.0)',
          desc: '',
          adjust: [
            '- (기능) 장비 잠금 기능을 추가했습니다.',
            '- (기능) 장비에 퍼센트 옵션을 추가했습니다.',
            '- (기능) 60~100레벨 던전을 추가했습니다.',
            '- (기능) 던전 클리어 시 낮은 확률(2.5%)로 독특 등급 장비가 드롭되며 무한 모드에서는 드롭되지 않습니다.',
            '- (기능) 던전 클리어 후 무한 도전을 해금합니다.'
          ],
          majorization: [
            '- (최적화) 상점 가격을 조정했습니다(초반 더 저렴, 후반 더 비싸며 최고 레벨은 110).',
            '- (최적화) 일부 신규 장비를 추가하고 수치를 조정했습니다.',
            '- (최적화) 90/100레벨 던전 난이도를 상향했습니다.'
          ],
          bug: [
            '- (버그) 수동으로 도전을 종료하면 던전이 가속되던 문제를 수정했습니다.'
          ]
        },]
    };
  },
  mounted() {
    this.checkedUpdateInfo = localStorage.getItem('version') == "1.2.2" ? true : false
  },
  methods: {
    eastereEgg1(e) {
      setTimeout(() => {
        this.reKeyCode = []
      }, 3000)
      this.reKeyCode.push(e.keyCode)
      if (JSON.stringify(this.reKeyCode) == JSON.stringify(this.keyCode)) {
        var p = this.findComponentUpward(this, 'index')
          if (!p.GMmodel) {
          p.GMmodel = true
          this.$store.commit("set_sys_info", {
            msg: `
              이스터에그를 찾아냈군요. 당신도 게임을 사랑하는 사람이네요.
            `,
            type: 'win'
          });
          this.$store.commit("set_sys_info", {
            msg: `
              GM 모드를 활성화했습니다. 플레이어라면 남용하지 말아 주세요.
            `,
            type: 'win'
          });
        }
      }
    },
    drawerOpen() {
      this.showExtrasInfo = true
      this.checkedUpdateInfo = true
      localStorage.setItem('version', '1.2.2')
    },
    closePanel() {
      localStorage.setItem('version', '1.2.2')
      this.showExtrasInfo = false
    },
    navToGithub() {
      window.open('https://github.com/Couy69/vue-idle-game', '_blank');
    },
    async submitSuggest() {
      if (this.disabled) {
        return
      }
      try {
        let data = await this.$api.post(
          "v1/Suggest/add",
          {
            name: this.name,
            suggest: this.suggest,
          }
        );
        console.log(data)
        if (data.data.error_code == 20000) {
          this.$store.commit("set_sys_info", {
            msg: `
              제안이 접수되었습니다. 정말 고마워요! 😘
            `,
            type: 'win'
          });
          this.name = ''
          this.suggest = ''
        } else {
          this.$store.commit("set_sys_info", {
            msg: `
              제출 실패: ${data.data.msg}
            `,
            type: 'win'
          });
        }
      } catch (error) {
        console.log(error);
      }
      this.disabled = true
      setTimeout(() => {
        this.disabled = false
      }, 1000)
    }
  }
};


</script>
<style lang="scss" scoped>
.extras {
  position: fixed;
  width: 0.5rem;
  height: 0.55rem;
  display: flex;
  bottom: 0.1rem;
  right: 0.8rem;
  z-index: 2;
  cursor: pointer;
  .update-info {
    margin-right: 0.2rem;
    cursor: pointer;
    width: 0.5rem;
    height: 0.55rem;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    img {
      width: 0.35rem;
      height: 0.35rem;
    }
    span {
      white-space: nowrap;
      font-size: 0.12rem;
    }
    .new {
      display: flex;
      width: 0.3rem;
      height: 0.16rem;
      position: absolute;
      top: 0rem;
      right: 0px;
      transform: translate(50%, -50%);
      background-image: url("../../assets/icons/menu/NEW.png");
      background-size: contain;
      background-repeat: no-repeat;
      animation: tipsMove 1s infinite;
    }
  }
}
@keyframes tipsMove {
  0% {
    transform: translate(50%, -50%);
  }
  25% {
    transform: translate(50%, -70%);
  }
  50% {
    transform: translate(50%, -50%);
  }
  75% {
    transform: translate(50%, -80%);
  }
  100% {
    transform: translate(50%, -50%);
  }
}
.drawer-update {
  position: fixed;
  width: 30%;
  height: 100%;
  background: #111;
  top: 0;
  right: 0;
  padding: 0.2rem;
  z-index: 10;
  .scroll {
    height: calc(100% - 2rem);
    overflow-y: auto;
    .vision {
      font-size: 0.16rem;
    }
    a {
      color: #fff;
      text-decoration: underline;
      font-size: 0.14rem;
      user-select: initial;
    }
  }
  .close {
    cursor: pointer;
    position: absolute;
    top: 0.13rem;
    right: 0.15rem;
    display: block;
    width: 0.3rem;
    height: 0.3rem;
    background-image: url(../../assets/icons/close.png);
    background-size: cover;
  }
  .info {
    padding: 0.2rem;
    text-align: left;
    h1 {
      margin: 0.06rem 0;
      font-size: 0.23rem;
      letter-spacing: 1px;
    }
    span {
      margin: 0.06rem;
      font-size: 0.13rem;
      letter-spacing: 1px;
    }
    h2 {
      padding-left: 0.2rem;
      line-height: 0.3rem;
      margin: 0.1rem 0;
      font-size: 0.18rem;
      letter-spacing: 1px;
    }
    p {
      padding-left: 0.25rem;
      line-height: 0.2rem;
      color: #fafafa;
      font-size: 0.13rem;
      letter-spacing: 1px;
    }
  }
}
.footer {
  border-top: 1px solid #444;
  position: absolute;
  bottom: 0;
  left: 0;
  background: #111;
  width: 100%;
  height: 2rem;
  padding: 0.1rem 0.3rem;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  .github {
    margin-bottom: 0.1rem;
    margin-left: 0.1rem;
    background: #fafafa;
    display: block;
    width: 0.32rem;
    height: 0.32rem;
    border-radius: 50%;
    background-image: url(../../assets/icons/github.svg);
    background-size: cover;
  }
  .footer-suggest {
    flex: 1;
    padding: 0 0.2rem;
    & > div {
      width: 100%;
      display: flex;
      margin: 0.1rem;
      justify-content: space-between;
    }
    textarea {
      width: 90%;
      height: 1rem;
      max-width: 4rem;
      max-height: 1.5rem;
    }
  }
  .footer-github {
    width: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    & > div {
      display: flex;
      margin: 0.1rem;
      justify-content: space-between;
    }
    span {
      text-align: center;
    }
  }
}
</style>
