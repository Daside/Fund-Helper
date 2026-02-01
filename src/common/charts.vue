<template>
  <div class="chart-container">
    <img 
      v-if="chartImageUrl" 
      :src="chartImageUrl" 
      alt="净值估算走势图"
      class="fund-chart-image"
      @error="handleImageError"
    />
    <div v-else class="chart-placeholder">
      <p>暂无估值走势图</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "chatrs",
  props: {
    darkMode: {
      type: Boolean,
      default: false,
    },
    fund: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      chartImageUrl: '',
    };
  },
  watch: {
    fund: {
      handler() {
        this.loadChartImage();
      },
      immediate: true,
    },
  },
  methods: {
    loadChartImage() {
      // 使用东方财富的静态图片URL
      const fundCode = this.fund.fundcode;
      // 根据基金代码判断前缀：0开头用 pic6，6开头用 pic4
      const prefix = fundCode.startsWith('0') || fundCode.startsWith('1') ? 'pic6' : 'pic4';
      this.chartImageUrl = `https://j4.dfcfw.com/charts/${prefix}/${fundCode}.png`;
    },
    handleImageError(e) {
      console.warn('估值走势图图片加载失败，可能基金处于休市或数据未更新', this.fund.fundcode);
      e.target.style.display = 'none';
      e.target.parentElement.innerHTML = '<div class="chart-placeholder"><p>暂无估值走势图</p></div>';
    },
  },
};
</script>

<style lang="scss" scoped>
.chart-container {
  width: 100%;
  min-height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.fund-chart-image {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
}

.chart-placeholder {
  width: 100%;
  min-height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  color: #909399;
  font-size: 14px;
}

// 深色模式
.darkMode .chart-container {
  background: #1f2937;
  
  .chart-placeholder {
    background: #374151;
    color: rgba(255, 255, 255, 0.6);
  }
}
</style>
