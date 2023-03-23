// app.js
App({
  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        traceUser: true
      })
    }
    wx.getSystemInfo({
      success: e => {
        this.globalData.StatusBar = e.statusBarHeight;
        let capsule = wx.getMenuButtonBoundingClientRect();
        if (capsule) {
          this.globalData.Custom = capsule;
          this.globalData.CustomBar = capsule.bottom + capsule.top - e.statusBarHeight;
        } else {
          this.globalData.CustomBar = e.statusBarHeight + 50;
        }
      }
    });
    const systemInfo = wx.getSystemInfoSync();
    let rect = wx.getMenuButtonBoundingClientRect();
    this.globalData.menuButtonBoundingRect = rect;
    this.globalData.statusBarHeight = systemInfo.statusBarHeight;
    this.globalData.menuHeaderHeight = rect.bottom + rect.top - systemInfo.statusBarHeight;
    this.globalData.systemInfo = systemInfo;
  },
  
  globalData: {
    userInfo: null
  }
})