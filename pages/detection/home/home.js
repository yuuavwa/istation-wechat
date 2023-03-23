// pages/detection/home/home.js

Page({

  /**
   * 页面的初始数据
   */
  data: {
    list_obj_counts: [
      { title: '数人数', name: 'person', color: 'purple', icon: 'camera', toPage: 'camera' },
      { title: '数车辆', name: 'car', color: 'mauve', icon: 'camera', toPage: 'camera'  },
      { title: '数绵羊', name: 'sheep', color: 'pink', icon: 'camera', toPage: 'camera'  },
      { title: '数苹果', name: 'apple', color: 'red', icon: 'camera', toPage: 'camera'  },
    ],
    list_typo_recognition: [
      { title: '错字识别', name: 'typo', color: 'purple', icon: 'camera' },
    ],
    list_quick_find: [
      { title: '领带', name: 'tie', color: 'purple', icon: 'camera' },
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})