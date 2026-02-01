<template>
  <el-dialog
    title="更新日志"
    :custom-class="darkMode ? 'changelog darkMode' : 'changelog'"
    :show-close="false"
    :close-on-click-modal="false"
    :modal-append-to-body="false"
    :close-on-press-escape="false"
    :visible.sync="centerDialogVisible"
    :top="top + 'px'"
    width="460px"
    center
  >
    <!-- <div v-if="netError" class="btn-row">
      网络不好？
      <el-button type="primary" @click="goGitee">去官网查看</el-button>
    </div> -->
    <div
      class="content"
      v-loading="loading"
      :element-loading-background="
        darkMode ? 'rgba(0, 0, 0, 0.9)' : 'rgba(255, 255, 255, 0.9)'
      "
    >
      <!-- 微信群二维码 -->
      <div class="qrcode-section">
        <p class="section-title">微信群二维码</p>
        <div class="qrcode-container">
          <img :src="weixinQrcodeImg" alt="微信群二维码" @error="handleImageError" />
        </div>
        <p class="qrcode-tips">扫码加入交流群，一起讨论基金投资 💬</p>
      </div>

      <!-- 更新日志 -->
      <div class="changelog-section" v-if="changelog.list">
        <h4 class="section-title">📋 更新日志</h4>
        
        <div v-if="changelog.htmlTip" v-html="changelog.htmlTip" class="html-tip"></div>
        
        <ul class="version-list">
          <li v-for="el in changelog.list" :key="el.version" class="version-item">
            <h5 class="version-header">
              <span class="version-number">v{{ el.version }}</span>
              <span class="btn red" v-if="localVersion == el.version">当前版本</span>
              <span class="btn primary" v-if="el.type == 2">重要更新</span>
            </h5>
            <ul class="content-list">
              <li
                :class="['content-item', i.type == 2 ? 'major' : '']"
                v-for="(i, ind) in el.content"
                :key="ind"
              >
                {{ i.content }}
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>

    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="close">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
var json = require("./changeLog.json");
const { version } = require("../../package.json");
import QRCode from "qrcodejs2";

export default {
  props: {
    top: {
      type: Number,
      default: 0,
    },
    darkMode: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      updateurl: {
        github: "https://x2rr.github.io/funds/src/common/changeLog.json",
        gitee: "https://rabt.gitee.io/funds/src/common/changeLog.json",
      },
      weixinQrcodeImg: './../icons/qrcode/mp.jpg',
      centerDialogVisible: false,
      qrcode: false,
      changelog: {},
      loading: true,
      netError: false,
      localVersion: version,
    };
  },
  mounted() {},
  methods: {
    handleImageError(e) {
      console.error('二维码图片加载失败，请确保文件存在：src/icons/qrcode/weixinqun.png');
      e.target.style.display = 'none';
      e.target.parentElement.innerHTML = '<div style="padding: 40px; color: #ef4444; font-size: 14px;">⚠️ 二维码图片未找到<br/>请将群二维码图片命名为 weixinqun.png<br/>并放到 src/icons/qrcode/ 目录下</div>';
    },
    goGitee() {
      window.open("http://rabt.gitee.io/funds/docs/dist/index.html#/ChangeLog");
    },
    getChangelog() {
      this.loading = true;
      // 直接使用本地导入的 JSON 数据
      this.changelog = json;
      this.loading = false;
      this.netError = false;
    },
    init() {
      this.centerDialogVisible = true;
      this.getChangelog();
    },
    setQrcode() {
      let that = this;
      this.qrcode = new QRCode("qrcode", {
        width: 160,
        height: 160, // 高度
        text: this.changelog.qrcode, // 二维码内容
      });
    },

    close() {
      if (this.qrcode) {
        this.qrcode.clear();
      }
      if (this.$refs.qrcode) {
        this.$refs.qrcode.innerHTML = null;
      }
      this.centerDialogVisible = false;

      this.$emit("close", false);
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .changelog.el-dialog {
  margin-bottom: 0 !important;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  overflow: hidden;
}

::v-deep .changelog .el-dialog__header {
  background: linear-gradient(135deg, rgba(91, 143, 249, 0.1) 0%, rgba(91, 143, 249, 0.05) 100%);
  border-bottom: 1px solid #e5e7eb;
  padding: 20px 24px;
}

::v-deep .changelog .el-dialog__title {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
}

::v-deep .changelog .el-dialog__footer {
  background: rgba(0, 0, 0, 0.02);
  border-top: 1px solid #e5e7eb;
  padding: 16px 24px;
}

::v-deep .changelog .el-dialog__body {
  padding: 20px 24px;
  background: #ffffff;
}

::v-deep .changelog .el-button--primary {
  background: #5b8ff9;
  border-color: #5b8ff9;
  padding: 10px 24px;
  border-radius: 8px;
  font-weight: 500;
}

::v-deep .changelog .el-button--primary:hover {
  background: #4a7de8;
  border-color: #4a7de8;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(91, 143, 249, 0.3);
}

.btn-row {
  text-align: center;
  padding: 40px 20px;
}

/* 二维码区域 */
.qrcode-section {
  text-align: center;
  padding: 24px 0;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 24px;
  
  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
    margin: 0 0 16px 0;
  }
  
  .qrcode-container {
    width: 220px;
    height: 220px;
    margin: 0 auto 16px;
    padding: 16px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    
    img {
      width: 100%;
      height: 100%;
      display: block;
      border-radius: 8px;
    }
  }
  
  .qrcode-tips {
    font-size: 14px;
    color: #6b7280;
    margin: 0;
    padding: 0 24px;
  }
}

/* 更新日志区域 */
.changelog-section {
  .section-title {
    font-size: 18px;
    font-weight: 700;
    color: #1f2937;
    margin: 0 0 20px 0;
    padding-bottom: 12px;
    border-bottom: 2px solid #5b8ff9;
  }
  
  .html-tip {
    text-align: center;
    padding: 12px 16px;
    margin-bottom: 20px;
    background: rgba(91, 143, 249, 0.1);
    border-radius: 8px;
    font-size: 14px;
    color: #374151;
    font-weight: 500;
  }
}

.version-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.version-item {
  margin-bottom: 24px;
  padding: 16px;
  background: rgba(0, 0, 0, 0.02);
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  transition: all 0.3s;
  
  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    border-color: #5b8ff9;
  }
}

.version-header {
  margin: 0 0 12px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  
  .version-number {
    font-size: 16px;
    font-weight: 700;
    color: #1f2937;
  }
}

.content-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.content-item {
  padding: 8px 0 8px 20px;
  font-size: 14px;
  line-height: 1.6;
  color: #4b5563;
  position: relative;
  
  &::before {
    content: "•";
    position: absolute;
    left: 8px;
    color: #5b8ff9;
    font-weight: bold;
  }
  
  &.major {
    font-weight: 600;
    color: #1f2937;
    
    &::before {
      content: "★";
      color: #ef4444;
    }
  }
}

#qrcode {
  display: none; /* 不再使用动态生成的二维码 */
}

.content {
  max-height: 500px;
  overflow-y: auto;
  
  /* 自定义滚动条 */
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
}

.btn {
  display: inline-block;
  line-height: 1;
  background: #ffffff;
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 12px;
  color: #374151;
  margin: 0 4px;
  outline: none;
  border: 1px solid #e5e7eb;
  font-weight: 500;
}

.red {
  color: #ef4444;
  border-color: rgba(239, 68, 68, 0.3);
  background: rgba(239, 68, 68, 0.1);
}

.primary {
  color: #5b8ff9;
  border-color: rgba(91, 143, 249, 0.3);
  background: rgba(91, 143, 249, 0.1);
}

/* 深色模式 */
::v-deep .changelog.darkMode.el-dialog {
  background: linear-gradient(135deg, #1a2332 0%, #1f2937 100%);
}

::v-deep .changelog.darkMode .el-dialog__header {
  background: rgba(255, 255, 255, 0.05);
  border-bottom-color: rgba(255, 255, 255, 0.1);
}

::v-deep .changelog.darkMode .el-dialog__title {
  color: #e5e7eb;
}

::v-deep .changelog.darkMode .el-dialog__body {
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
}

::v-deep .changelog.darkMode .el-dialog__footer {
  background: rgba(0, 0, 0, 0.2);
  border-top-color: rgba(255, 255, 255, 0.1);
}

::v-deep .changelog.darkMode .el-button--primary {
  background: rgba(91, 143, 249, 0.8);
  border-color: rgba(91, 143, 249, 0.8);
}

::v-deep .changelog.darkMode .el-button--primary:hover {
  background: #5b8ff9;
  border-color: #5b8ff9;
}

.darkMode {
  .qrcode-section {
    border-bottom-color: rgba(255, 255, 255, 0.1);
    
    .section-title {
      color: #e5e7eb;
    }
    
    .qrcode-container {
      background: #ffffff;
    }
    
    .qrcode-tips {
      color: rgba(255, 255, 255, 0.7);
    }
  }
  
  .changelog-section {
    .section-title {
      color: #e5e7eb;
      border-bottom-color: rgba(91, 143, 249, 0.5);
    }
    
    .html-tip {
      background: rgba(91, 143, 249, 0.15);
      color: rgba(255, 255, 255, 0.8);
    }
  }
  
  .version-item {
    background: rgba(255, 255, 255, 0.03);
    border-color: rgba(255, 255, 255, 0.1);
    
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(91, 143, 249, 0.5);
    }
  }
  
  .version-header .version-number {
    color: #e5e7eb;
  }
  
  .content-item {
    color: rgba(255, 255, 255, 0.7);
    
    &.major {
      color: #e5e7eb;
    }
  }
  
  .btn {
    background: rgba(255, 255, 255, 0.05);
    color: rgba(255, 255, 255, 0.7);
    border-color: rgba(255, 255, 255, 0.1);
  }
  
  .red {
    color: #ef4444;
    border-color: rgba(239, 68, 68, 0.3);
    background: rgba(239, 68, 68, 0.15);
  }
  
  .primary {
    color: #5b8ff9;
    border-color: rgba(91, 143, 249, 0.3);
    background: rgba(91, 143, 249, 0.15);
  }
  
  .content {
    &::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
    }
    
    &::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
    }
    
    &::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  }
}
</style>
