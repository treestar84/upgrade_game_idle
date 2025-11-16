<template>
  <div class="setting">
    <!-- <a class="github" target="_blank" @click="navToGithub" title="소스 코드" src="https://github.com/Couy69/vue-idle-game"></a> -->
    <div class="update-info" @click="clearSaveData" type="primary">
      <img src="../../assets/icons/menu/clear.png" alt="">
      <span>저장데이터 삭제</span>
    </div>

  </div>
</template>
<script>
import { assist } from '../../assets/js/assist';
export default {
  name: "setting",
  mixins: [assist],
  data() {
    return {
    };
  },
  mounted() {

  },
  methods: {
    clearSaveData() {
      this.$message({
        message: '저장 데이터가 초기화되고 게임이 새로고침됩니다. 계속하시겠습니까?',
        title:'알림',
        confirmBtnText:'네, 다시 시작할게요!',
        onClose: () => {
          localStorage.removeItem("_sd")
          location.reload();
        }
      })
    }
  }
};


</script>
<style lang="scss" scoped>
.setting {
  position: fixed;
  width: 0.5rem;
  height: 0.55rem;
  display: flex;
  bottom: 0.1rem;
  right: 0.1rem;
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
  }
}
</style>
