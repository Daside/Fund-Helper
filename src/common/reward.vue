<template>
  <div v-if="rewardShadow" class="shadow" @click.self="close">
    <div class="reward-box" :style="{ marginTop: top + 'px' }">
      <div class="reward-header">
        <h3>✨ 支持作者</h3>
        <button class="close-btn" @click="close">
          <svg viewBox="0 0 1024 1024" width="16" height="16">
            <path d="M563.8 512l262.5-312.9c4.4-5.2.7-13.1-6.1-13.1h-79.8c-4.7 0-9.2 2.1-12.3 5.7L511.6 449.8 295.1 191.7c-3-3.6-7.5-5.7-12.3-5.7H203c-6.8 0-10.5 7.9-6.1 13.1L459.4 512 196.9 824.9c-4.4 5.2-.7 13.1 6.1 13.1h79.8c4.7 0 9.2-2.1 12.3-5.7l216.5-258.1 216.5 258.1c3 3.6 7.5 5.7 12.3 5.7h79.8c6.8 0 10.5-7.9 6.1-13.1L563.8 512z" fill="currentColor"/>
          </svg>
        </button>
      </div>
      
      <div class="tab-row">
        <button
          @click="checked = 'wepay'"
          :class="['payment-tab', checked == 'wepay' ? 'checked' : '']"
        >
          <svg class="icon" viewBox="0 0 1024 1024" width="18" height="18">
            <path d="M385.6 681.6c-13.7 0-26.5-7.6-33.2-19.8L168.7 339.2c-6.7-12.2-6.4-27.1 0.8-39.1 7.1-11.9 19.9-19.3 33.7-19.3h383.3c13.7 0 26.6 7.4 33.7 19.3 7.1 11.9 7.5 26.9 0.8 39.1L437.3 661.8c-6.8 12.3-19.7 19.8-33.4 19.8H385.6z" fill="#09BB07"/>
          </svg>
          微信支付
        </button>
        <button
          @click="checked = 'alipay'"
          :class="['payment-tab', checked == 'alipay' ? 'checked' : '']"
        >
          <svg class="icon" viewBox="0 0 1024 1024" width="18" height="18">
            <path d="M1023.795 701.015c-0.442 0.442-89.041 86.593-279.577 42.646-190.536-43.726-289.577-218.421-289.577-218.421 60.641-29.873 123.729-67.305 182.392-110.171 57.857-42.425 109.951-89.262 145.04-134.794H536.287v-55.193h211.863v-55.193H536.287v-55.193c0-15.249-12.401-27.65-27.65-27.65H453.83c-15.249 0-27.65 12.401-27.65 27.65v55.193H214.317v55.193h211.863v55.193H248.891v27.65c0 0 6.466 205.626 356.398 324.887 0 0-162.481 88.599-359.844 63.305 0 0-21.934 59.118 106.284 91.028 128.439 31.91 278.694-29.211 374.521-96.517 95.607-67.305 229.378-191.198 297.103-312.486C1091.1 531.919 1089.657 635.714 1023.795 701.015zM642.57 490.934c-55.635 40.318-115.835 76.418-175.814 104.288-124.391-78.861-181.489-187.309-181.489-187.309h494.738C738.532 453.061 698.205 450.616 642.57 490.934z" fill="#00A0E9"/>
          </svg>
          支付宝
        </button>
      </div>
      
      <div class="qrcode">
        <div class="qrcode-container">
          <img
            :src="
              checked == 'wepay'
                ? './../icons/qrcode/wepay.png'
                : './../icons/qrcode/alipay.png'
            "
          />
        </div>
      </div>
      
      <p class="tips reward-tips">
        <svg class="tips-icon" viewBox="0 0 1024 1024" width="16" height="16">
          <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" fill="currentColor"/>
          <path d="M512 336m-48 0a48 48 0 1 0 96 0 48 48 0 1 0-96 0Z" fill="currentColor"/>
          <path d="M536 448h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z" fill="currentColor"/>
        </svg>
        感谢您的支持，自选基金才能一直保持更新，增加更多功能 💖
      </p>
      
      <div class="tab-row action-row">
        <button class="btn btn-primary" @click="close">
          打赏好了 🎉
        </button>
        <button class="btn btn-secondary" @click="close">
          下次一定
        </button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    top: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      rewardShadow: false,
      checked: "wepay",
    };
  },
  mounted() {},
  methods: {
    init() {
      this.rewardShadow = true;
    },
    close() {
      this.rewardShadow = false;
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
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.reward-box {
  background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
  border-radius: 16px;
  width: 400px;
  max-width: 90vw;
  margin: 0 auto;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
  overflow: hidden;
}

.reward-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: rgba(91, 143, 249, 0.05);
  border-bottom: 1px solid rgba(91, 143, 249, 0.1);
  
  h3 {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
  }
}

.close-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: rgba(0, 0, 0, 0.05);
  color: #6b7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  padding: 0;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.1);
  color: #1f2937;
  transform: scale(1.1);
}

.tab-row {
  padding: 20px 24px;
  display: flex;
  gap: 12px;
  justify-content: center;
}

.payment-tab {
  flex: 1;
  max-width: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.3s;
  outline: none;
  
  .icon {
    transition: transform 0.3s;
  }
}

.payment-tab:hover {
  border-color: #5b8ff9;
  background: rgba(91, 143, 249, 0.05);
  transform: translateY(-2px);
  
  .icon {
    transform: scale(1.1);
  }
}

.payment-tab.checked {
  color: #5b8ff9;
  background: rgba(91, 143, 249, 0.1);
  border-color: #5b8ff9;
  font-weight: 600;
}

.qrcode {
  padding: 20px 24px;
}

.qrcode-container {
  width: 256px;
  height: 256px;
  margin: 0 auto;
  padding: 16px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  
  img {
    width: 100%;
    height: 100%;
    display: block;
  }
}

.tips {
  font-size: 14px;
  margin: 0;
  color: #6b7280;
  line-height: 1.6;
  padding: 16px 32px;
}

.reward-tips {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(91, 143, 249, 0.05);
  border-radius: 8px;
  margin: 0 24px 20px;
  
  .tips-icon {
    flex-shrink: 0;
    color: #5b8ff9;
  }
}

.action-row {
  padding: 20px 24px;
  background: rgba(0, 0, 0, 0.02);
  border-top: 1px solid #e5e7eb;
}

.btn {
  flex: 1;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  border: none;
  transition: all 0.3s;
}

.btn-primary {
  background: #5b8ff9;
  color: #ffffff;
}

.btn-primary:hover {
  background: #4a7de8;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(91, 143, 249, 0.3);
}

.btn-secondary {
  background: #ffffff;
  color: #6b7280;
  border: 1px solid #e5e7eb;
}

.btn-secondary:hover {
  background: #f9fafb;
  border-color: #d1d5db;
}

/* 深色模式 */
.darkMode .reward-box {
  background: linear-gradient(135deg, #1a2332 0%, #1f2937 100%);
  
  .reward-header {
    background: rgba(255, 255, 255, 0.05);
    border-bottom-color: rgba(255, 255, 255, 0.1);
    
    h3 {
      color: #e5e7eb;
    }
  }
  
  .close-btn {
    background: rgba(255, 255, 255, 0.05);
    color: rgba(255, 255, 255, 0.5);
  }
  
  .close-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #e5e7eb;
  }
  
  .payment-tab {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.7);
  }
  
  .payment-tab:hover {
    background: rgba(91, 143, 249, 0.1);
    border-color: rgba(91, 143, 249, 0.5);
  }
  
  .payment-tab.checked {
    background: rgba(91, 143, 249, 0.15);
    border-color: #5b8ff9;
    color: #5b8ff9;
  }
  
  .qrcode-container {
    background: #ffffff;
  }
  
  .tips {
    color: rgba(255, 255, 255, 0.7);
  }
  
  .reward-tips {
    background: rgba(91, 143, 249, 0.1);
  }
  
  .action-row {
    background: rgba(0, 0, 0, 0.2);
    border-top-color: rgba(255, 255, 255, 0.1);
  }
  
  .btn-primary {
    background: rgba(91, 143, 249, 0.8);
  }
  
  .btn-primary:hover {
    background: #5b8ff9;
  }
  
  .btn-secondary {
    background: rgba(255, 255, 255, 0.05);
    color: rgba(255, 255, 255, 0.7);
    border-color: rgba(255, 255, 255, 0.1);
  }
  
  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.2);
  }
}
</style>
