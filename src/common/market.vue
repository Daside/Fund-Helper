<template>
  <div v-if="boxShadow" class="shadow" :class="darkMode ? 'darkMode' : ''">
    <div class="content-box">
      <h5>行情中心</h5>
      <el-tabs v-model="activeName" type="border-card" @tab-click="handleClick">
        <el-tab-pane lazy label="大盘资金" name="first">
          <market-line :darkMode="darkMode" ref="first"></market-line>
        </el-tab-pane>
        <el-tab-pane lazy label="行业板块" name="second">
          <market-bar :darkMode="darkMode" ref="second"></market-bar>
        </el-tab-pane>
        <el-tab-pane lazy label="北向资金" name="third">
          <market-S2N :darkMode="darkMode" ref="third"></market-S2N>
        </el-tab-pane>
        <el-tab-pane lazy label="南向资金" name="fourth">
          <market-N2S :darkMode="darkMode" ref="fourth"></market-N2S>
        </el-tab-pane>
      </el-tabs>

      <div class="tab-row">
        <input class="btn" type="button" value="返回列表" @click="close" />
      </div>
    </div>
  </div>
</template>

<script>
import marketLine from "./marketLine";
import marketBar from "./marketBar";
import marketS2N from "./marketS2N";
import marketN2S from "./marketN2S";
// import charts2 from "./charts2";
export default {
  components: {
    marketLine,
    marketBar,
    marketS2N,
    marketN2S,
  },
  name: "market",
  props: {
    darkMode: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      activeName: "first",
      boxShadow: false,
    };
  },
  watch: {},
  mounted() {},
  methods: {
    handleClick(tab, event) {
      this.activeName = tab.name;
    },
    init() {
      this.boxShadow = true;
    },
    close() {
      this.boxShadow = false;
      this.$emit("close", false);
    },
  },
};
</script>

<style lang="scss" scoped>
.shadow {
  position: fixed;
  width: 100%;
  height: 100%;
  padding: 0;
  z-index: 1001;
  box-sizing: border-box;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.content-box {
  width: 85vw;
  max-width: 1000px;
  max-height: 85vh;
  background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
  border-radius: 16px;
  padding: 24px;
  margin: 0 auto;
  text-align: center;
  line-height: 1;
  vertical-align: middle;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  display: flex;
  flex-direction: column;

  @media (max-width: 767px) {
    width: 96vw;
    max-height: 90vh;
    padding: 12px;
    
    h5 {
      font-size: 16px;
      padding-bottom: 10px;
    }
    
    ::v-deep .el-tabs__item {
      padding: 0 8px;
      font-size: 12px;
      height: 36px;
      line-height: 36px;
    }
  }
  
  h5 {
    margin: 0;
    padding: 0 0 16px 0;
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
  }
  
  ::v-deep .el-tabs {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  
  ::v-deep .el-tabs__content {
    flex: 1;
    overflow: auto;
  }
  
  ::v-deep .el-tab-pane {
    height: 100%;
  }
  
  ::v-deep .el-tabs__item {
    padding: 0 20px;
    height: 40px;
    line-height: 40px;
    font-size: 14px;
    font-weight: 500;
  }
  
  ::v-deep .el-tabs--border-card {
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    box-shadow: none;
  }
  
  ::v-deep .el-tabs--border-card > .el-tabs__header {
    background-color: #f9fafb;
    border-bottom: 1px solid #e5e7eb;
    border-radius: 12px 12px 0 0;
  }
  
  ::v-deep .el-tabs--border-card > .el-tabs__header .el-tabs__item {
    border-right: 1px solid #e5e7eb;
    transition: all 0.3s;
  }
  
  ::v-deep .el-tabs--border-card > .el-tabs__header .el-tabs__item.is-active {
    background-color: #5b8ff9;
    color: #ffffff;
    border-right-color: #5b8ff9;
    border-left-color: #5b8ff9;
  }
  
  ::v-deep .el-tabs--border-card > .el-tabs__header .el-tabs__item:hover {
    background-color: rgba(91, 143, 249, 0.1);
  }
}

.btn {
  display: inline-block;
  line-height: 1;
  cursor: pointer;
  background: #5b8ff9;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  color: #ffffff;
  margin: 0 5px;
  outline: none;
  border: none;
  font-weight: 500;
  transition: all 0.3s;
}

.btn:hover {
  background: #4a7de8;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(91, 143, 249, 0.3);
}

.tab-row {
  padding: 16px 0 0 0;
}

.tab-row:after,
.tab-row:before {
  display: table;
  content: "";
}

.tab-row:after {
  clear: both;
}

.shadow.darkMode {
  .content-box {
    background: linear-gradient(135deg, #1a2332 0%, #1f2937 100%);
    border: 1px solid rgba(255, 255, 255, 0.1);
    
    h5 {
      color: #e5e7eb;
    }
  }
  
  .btn {
    background: rgba(91, 143, 249, 0.8);
    color: #ffffff;
  }
  
  .btn:hover {
    background: rgba(91, 143, 249, 1);
  }
  
  ::v-deep .el-tabs--border-card {
    background-color: transparent;
    border: 1px solid rgba(255, 255, 255, 0.1);
    
    > .el-tabs__header {
      background-color: rgba(255, 255, 255, 0.05);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      
      .el-tabs__item {
        color: rgba(255, 255, 255, 0.7);
        border-right: 1px solid rgba(255, 255, 255, 0.1);
        
        &.is-active {
          background-color: rgba(91, 143, 249, 0.8);
          color: #ffffff;
          border-right-color: rgba(91, 143, 249, 0.8);
          border-left-color: rgba(91, 143, 249, 0.8);
        }
        
        &:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }
      }
    }
  }
  
  ::v-deep .el-radio-button--mini .el-radio-button__inner {
    background-color: rgba(255, 255, 255, 0.05);
    color: rgba(255, 255, 255, 0.7);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  ::v-deep .el-radio-button__orig-radio:checked + .el-radio-button__inner {
    background-color: rgba(91, 143, 249, 0.8);
    color: #ffffff;
    border-color: rgba(91, 143, 249, 0.8);
  }
}
</style>
