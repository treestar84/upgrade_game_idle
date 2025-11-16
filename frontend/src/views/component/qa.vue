<template>
  <div class="qa">
    <!-- <a class="github" target="_blank" @click="navToGithub" title="소스 코드" src="https://github.com/Couy69/vue-idle-game"></a> -->
    <div class="update-info" @click="drawerOpen" type="primary">
      <img src="../../assets/icons/menu/Q&A.png" alt="">
      <span>Q&A</span>
      <i class="new" v-if="!checkedUpdateInfo"></i>
    </div>
    <transition name="fade">
      <div class="drawer-update" v-if="showExtrasInfo">
        <i class="close" @click="closePanel"></i>
        <h1>Q&A</h1>
        <p>이전 플레이어들이 남긴 질문을 모아두었습니다.</p>
        <p>피드백이 정말 많아 모두 소개하긴 어렵지만, 반영된 제안은 업데이트 노트에 이름을 남기고 있어요.</p>
        <div class="scroll">
          <div class="info" v-for="(item,index) in update" :key="index">
            <h1>{{item.name}}<span>({{GMTToStr(item.created_at)}})</span>:</h1>
            <p v-if="item.suggest"> {{item.suggest}}</p>
            <p style="padding-left:0"><img src="../../assets/img/35017881.jpg" alt="">:<span>{{item.standby1}}</span> </p>
          </div>
        </div>
      </div>
    </transition>

  </div>
</template>
<script>
import { assist } from '../../assets/js/assist';
export default {
  name: "qa",
  mixins: [assist],
  data() {
    return {
      checkedUpdateInfo: false,
      showExtrasInfo: false,
      // TODO: 
      update: [
        {
          name: 'Mujiang',
          suggest: '업데이트할수록 점점 강해지고 있어요.',
          created_at: '2020-11-26 19:13:42',
          standby1: '장비가 계속 강해지는 만큼 던전 난이도도 함께 조정되고 있어 지금이 가장 밸런스가 맞는 상태입니다.',
        }, {
          name: 'QQ',
          suggest: '자동 판매를 장비 색상으로 설정하고 창고도 추가해 줄 수 있나요? 캐릭터 레벨 개념이 없는 것 같아요.',
          created_at: '2020-11-26 20:26:15',
          standby1: '자동 판매 설정은 고려 중이지만 창고는 당분간 추가 계획이 없습니다. 캐릭터 레벨은 따로 존재하지 않고 착용 장비 레벨을 기준으로 계산하며 상점 장비도 같은 방식으로 결정됩니다.',
        }, {
          name: 'Mujiang',
          suggest: '무한 모드에서 위로 도전과 반복 도전이 똑같이 느껴져요.',
          created_at: '2020-11-26 20:36:07',
          standby1: '반복은 현재 층수를 계속 도는 것이고, 위로 도전은 성공 시 다음 층으로 진행합니다.',
        }, {
          name: 'Mrlin',
          suggest: '강화 수치를 다른 장비로 옮길 수 있나요?',
          created_at: '2020-11-27 10:12:47',
          standby1: '현재는 불가능하며 앞으로도 추가할 계획이 없습니다.',
        }, {
          name: 'YunPlayer',
          suggest: '게임 정말 재미있어요! 강화 성공 확률을 표시해 줄 수 있나요?',
          created_at: '2020-11-27 07:53:55',
          standby1: '이미 강화 툴팁에 확률 정보를 추가했습니다.',
        }, {
          name: 'Bu Yuhe Yin',
          suggest: '스사노오 반지를 착용했는데 체력이 100밖에 되지 않아요.',
          created_at: '2020-11-27 10:36:10',
          standby1: '캐릭터 기본 체력이 100이므로 HP 옵션이 붙은 장비를 착용하지 않으면 수치가 그대로입니다.',
        }, {
          name: 'zjw',
          suggest: '착용 중인 장비도 강화할 수 있나요?',
          created_at: '2020-11-27 10:44:04',
          standby1: '강화하려면 장비를 잠시 해제해야 합니다.',
        }, {
          name: 'masy',
          suggest: '백그라운드에서 실행할 수 없나요? 전환하면 자동으로 일시정지됩니다.',
          created_at: '2020-11-28 09:18:31',
          standby1: '브라우저 정책 때문에 백그라운드로 전환하면 해당 탭이 일시정지됩니다. Chrome 사용자는 주소창에 chrome://flags/를 입력하고 calc 항목을 검색한 뒤 Disabled로 설정해 보세요.',
        }, {
          name: 'MarkH2',
          suggest: '장비 희귀도 설명을 추가해 줄 수 있나요?',
          created_at: '2020-11-28 14:34:37',
          standby1: '희귀도: 낡은 - 일반 - 영웅 - 전설 - 독특. 등급이 높을수록 옵션 수와 능력치가 좋아집니다.',
        }]
    };
  },
  mounted() {
    this.checkedUpdateInfo = localStorage.getItem('checkedUpdateInfo')
    this.update = this.update.reverse()
    this.getSuggest()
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
              이스터에그를 찾아냈군요. 역시 게임을 사랑하는 분이네요.
            `,
            type: 'win'
          });
          this.$store.commit("set_sys_info", {
            msg: `
              GM 모드를 켰습니다. 플레이어라면 남용하지 말아 주세요.
            `,
            type: 'win'
          });
        }
      }
    },
    drawerOpen() {
      this.showExtrasInfo = true
      this.checkedUpdateInfo = true
      localStorage.setItem('checkedUpdateInfo', true)
    },
    closePanel() {
      localStorage.setItem('checkedUpdateInfo', true)
      this.showExtrasInfo = false
    },
    GMTToStr(time) {
      let date = new Date(time)
      let Str = date.getFullYear() + '-' +
        (date.getMonth() + 1) + '-' +
        date.getDate() + ' ' +
        date.getHours() + ':' +
        date.getMinutes() + ':' +
        date.getSeconds()
      return Str
    },
    async getSuggest() {
      try {
        let data = await this.$api.post(
          "v1/Suggest/getReviewed", {
          page: 1,
          size: 30
        }
        );
        if (data.data.error_code == 20000) {
          this.update = data.data.content.rows
        } else {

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
.qa {
  position: fixed;
  width: 0.5rem;
  height: 0.55rem;
  display: flex;
  bottom: 0.1rem;
  right: 1.5rem;
  z-index: 1;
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
    height: calc(100% - 0.5rem);
    overflow-y: auto;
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
    user-select:text;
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
      margin: 0.1rem;
      padding-left: 0.25rem;
      line-height: 0.2rem;
      color: #fafafa;
      font-size: 0.14rem;
      letter-spacing: 1px;
      display: flex;
      align-items: center;
      img {
        margin-right: 0.1rem;
        border-radius: 50%;
        width: 0.25rem;
        height: 0.25rem;
      }
    }
  }
}
</style>
