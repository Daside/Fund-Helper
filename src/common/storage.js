// Chrome扩展 storage API 的 localStorage 适配器
// 用于将 Chrome 扩展转为网页应用

const StorageAPI = {
  // 模拟 chrome.storage.sync.get
  get(keys, callback) {
    const result = {};
    const keysArray = Array.isArray(keys) ? keys : [keys];

    keysArray.forEach((key) => {
      const value = localStorage.getItem(key);
      if (value !== null) {
        try {
          result[key] = JSON.parse(value);
        } catch (e) {
          result[key] = value;
        }
      }
    });

    if (callback) {
      callback(result);
    }
    return result;
  },

  // 模拟 chrome.storage.sync.set
  set(items, callback) {
    Object.keys(items).forEach((key) => {
      const value = items[key];
      localStorage.setItem(key, JSON.stringify(value));
    });

    if (callback) {
      callback();
    }
  },

  // 模拟 chrome.runtime.sendMessage
  sendMessage(message, callback) {
    // 发布消息到事件总线
    window.dispatchEvent(new CustomEvent('chrome-message', {
      detail: { message, callback }
    }));
  },

  // 模拟 chrome.tabs.create
  create(options) {
    window.open(options.url, '_blank');
  }
};

// 挂载到全局
window.chrome = window.chrome || {};
window.chrome.storage = window.chrome.storage || {};
window.chrome.storage.sync = StorageAPI;
window.chrome.tabs = { create: StorageAPI.create };
window.chrome.runtime = {
  sendMessage: StorageAPI.sendMessage,
  lastError: null
};

// 初始化默认数据
function initDefaultData() {
  const defaults = {
    fundList: ["001618"],
    fundListM: [],
    seciList: ["1.000001", "1.000300", "0.399001", "0.399006"],
    showAmount: false,
    showGains: false,
    showCost: false,
    showCostRate: false,
    showGSZ: false,
    darkMode: false,
    normalFontSize: false,
    isLiveUpdate: false,
    showBadge: 1,
    BadgeContent: 1,
    userId: null,
    grayscaleValue: 0,
    opacityValue: 0,
    sortTypeObj: {},
    RealtimeFundcode: null,
    RealtimeIndcode: null
  };

  Object.keys(defaults).forEach((key) => {
    if (localStorage.getItem(key) === null) {
      localStorage.setItem(key, JSON.stringify(defaults[key]));
    }
  });
}

// 模拟获取当前是否是交易时间
window.chrome.runtime.sendMessageForDate = function(callback) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const time = hour * 60 + minute;

  // 周一到周五 9:30-15:00 为交易时间
  const isDuringDate = day >= 1 && day <= 5 &&
    time >= 9 * 60 + 30 && time < 15 * 60;

  callback({ farewell: isDuringDate });
};

// 初始化
initDefaultData();
