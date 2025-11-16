<template>
  <div class="c-tooltip">
    <div class="c-tooltip-content" @mouseover="showTips($event)" @mouseleave="closeTips" ref="content">
      <slot name="content"></slot>
    </div>
    <!-- 일반 툴팁 (데스크탑 또는 placement가 top이 아닌 경우) -->
    <div class="c-tooltip-tip" :class="placement" v-if="tipsShow && !renderToBody" :style='tipsStyle'>
      <slot name="tip"></slot>
    </div>
    <!-- body 렌더링용 숨겨진 참조 -->
    <div class="c-tooltip-tip-hidden" ref="tipContent" v-show="false">
      <slot name="tip"></slot>
    </div>
  </div>
</template>
<script>
export default {
  name: "c-tooltip",
  props: ['placement'],
  data() {
    return {
      tipsShow: false,
      tipsStyle: {},
      renderToBody: false,
      tooltipEl: null
    };
  },
  mounted() {
    this.checkIfNeedBodyRender()
    window.addEventListener('resize', this.checkIfNeedBodyRender)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.checkIfNeedBodyRender)
    this.removeBodyTooltip()
  },
  methods: {
    checkIfNeedBodyRender() {
      // 모바일이고 placement가 'top'인 경우에만 body에 렌더링
      const isMobile = window.innerWidth <= 768
      this.renderToBody = isMobile && this.placement === 'top'
    },
    showTips(e) {
      this.tipsShow = true

      if (this.renderToBody) {
        this.$nextTick(() => {
          this.createBodyTooltip()
          this.updateTooltipPosition()
        })
      }
    },
    closeTips() {
      this.tipsShow = false
      if (this.renderToBody) {
        this.removeBodyTooltip()
      }
    },
    createBodyTooltip() {
      if (this.tooltipEl) return

      // body에 툴팁 엘리먼트 생성
      this.tooltipEl = document.createElement('div')
      this.tooltipEl.className = 'c-tooltip-tip-body top'

      // 숨겨진 참조 div에서 내용을 복사
      if (this.$refs.tipContent) {
        // tipContent의 모든 자식 노드를 복사
        const children = this.$refs.tipContent.childNodes
        children.forEach(child => {
          this.tooltipEl.appendChild(child.cloneNode(true))
        })
      }

      document.body.appendChild(this.tooltipEl)
    },
    updateTooltipPosition() {
      if (!this.tooltipEl || !this.$refs.content) return

      const rect = this.$refs.content.getBoundingClientRect()

      // 버튼 왼쪽에 배치
      this.tooltipEl.style.position = 'fixed'
      this.tooltipEl.style.top = `${rect.top + rect.height / 2}px`
      this.tooltipEl.style.right = `${window.innerWidth - rect.left + 10}px`
      this.tooltipEl.style.transform = 'translateY(-50%)'
      this.tooltipEl.style.zIndex = '10000'
    },
    removeBodyTooltip() {
      if (this.tooltipEl && this.tooltipEl.parentNode) {
        this.tooltipEl.parentNode.removeChild(this.tooltipEl)
        this.tooltipEl = null
      }
    }
  },

};


</script>
<style lang="scss" scoped>
.c-tooltip,.c-tooltip-content {
  position: relative;
  width: 100%;
  cursor: pointer;
}
.c-tooltip-tip {
  bottom:-.05rem;
  position: absolute;
  left:50%;
  transform: translate(-50%,100%);
  min-width: 2rem;
  border: 1px solid #fff;
  border-radius: 4px;
  padding: 0.15rem;
  background: #111111;
  padding-top: 0.45rem;
  font-size: 0.12rem;
  font-weight: normal;
  z-index: 9999;
  box-shadow: 0 0 3px 3px rgba($color: #000000, $alpha: 1.0);
  .info {
    font-size: 0.12rem;
    font-weight: normal;
    margin-top: 0.05rem;
  }
  &::after {
    position: absolute;
    top: 0.05rem;
    left: 50%;
    transform: translateX(-50%);
    content: "";
    display: flex;
    width: 0.4rem;
    height: 0.4rem;
    background-image: url(../../assets/icons/tips.png);
    background-size: cover;
  }
}
.top{
  top:-0.25rem;
  transform: translate(-50%,-100%);
  bottom: initial;
}
</style>
<style lang="scss">
/* body에 렌더링되는 툴팁 스타일 (scoped 제외) */
.c-tooltip-tip-body {
  position: fixed;
  min-width: 2rem;
  max-width: 3.5rem;
  border: 1px solid #fff;
  border-radius: 4px;
  padding: 0.15rem;
  background: #111111;
  padding-top: 0.45rem;
  font-size: 0.12rem;
  font-weight: normal;
  z-index: 10000;
  box-shadow: 0 0 3px 3px rgba(0, 0, 0, 1.0);
  pointer-events: none;

  .info {
    font-size: 0.12rem;
    font-weight: normal;
    margin-top: 0.05rem;
    color: #fff;
  }

  p {
    margin: 0;
    padding: 0;
  }

  &::after {
    position: absolute;
    top: 0.05rem;
    left: 50%;
    transform: translateX(-50%);
    content: "";
    display: flex;
    width: 0.4rem;
    height: 0.4rem;
    background-image: url(../../assets/icons/tips.png);
    background-size: cover;
  }

  &.top::after {
    left: auto;
    right: 0.1rem;
    transform: none;
  }
}
</style>
