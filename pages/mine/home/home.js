Component({
  options: {
    addGlobalClass: true,
  },
  data: {
    odTotalNum: 0,
    odTotalObjs: 0,
    odPoints: 0,
    userInfo:'',
    nickName:'testUser',
    isLogin: false
  },
  
  attached() {
    console.log("success")
    let that = this;
    wx.showLoading({
      title: '数据加载中',
      mask: true,
    })
    let i = 0;
    numDH();
    function numDH() {
      if (i < 20) {
        setTimeout(function () {
          that.setData({
            odTotalNum: i,
            odTotalObjs: i,
            odPoints: i
          })
          i++
          numDH();
        }, 20)
      } else {
        that.setData({
          odTotalNum: that.coutNum(20),
          odTotalObjs: that.coutNum(3000),
          odPoints: that.coutNum(19)
        })
      }
    }
    wx.hideLoading()
  },
  methods: {
    resetData(){
      let that = this;
      that.setData({
        odTotalNum: 0,
        odTotalObjs: 0,
        odPoints: 0,
        userInfo:'',
        nickName:'testUser',
        isLogin: false
      });
    },
    coutNum(e) {
      if (e > 1000 && e < 10000) {
        e = (e / 1000).toFixed(1) + 'k'
      }
      if (e > 10000) {
        e = (e / 10000).toFixed(1) + 'W'
      }
      return e
    },
    CopyLink(e) {
      wx.setClipboardData({
        data: e.currentTarget.dataset.link,
        success: res => {
          wx.showToast({
            title: '已复制',
            duration: 1000,
          })
        }
      })
    },
    showModal(e) {
      this.setData({
        modalName: e.currentTarget.dataset.target
      })
    },
    hideModal(e) {
      this.setData({
        modalName: null
      })
    },
    showQrcode() {
      wx.previewImage({
        urls: ['https://image.weilanwl.com/color2.0/zanCode.jpg'],
        current: 'https://image.weilanwl.com/color2.0/zanCode.jpg' // 当前显示图片的http链接      
      })
    },
    logout(){
      var that = this;
      wx.removeStorage({
        key: 'userInfo',
        success(res){
          wx.showModal({
            title: '提示',
            content: '是否确定退出？',
            complete: (res) => {
              if (res.cancel) {
                
              }
          
              if (res.confirm) {
                that.resetData();
                // wx.reLaunch({
                //   url: '/pages/mine/home/home',
                // })
              }
            }
          })
        }
      })
    },
    login(res) {
      var that = this;
      wx.login({
        success(res2) {
          that.setData({
            code: res2.code,
            encryptedData: res.detail.encryptedData,
            iv: res.detail.iv,
            isLogin: true
          })
          wx.checkSession({
            success() {
              //code 未过期，并且在本生命周期一直有效
              console.log("checksession success");
              if (res.detail.errMsg == "getPhoneNumber:ok") {
                console.log(res);
              } else {
                console.log(res);
                console.log("点击了拒绝授权");
              }
            },
            fail() {
              // session_key 已经失效，需要重新执行登录流程
              console.log("code失效")
              wx.login({
                success(res) {
                  that.setData({
                    code: res.code
                  })
                }
              })
              that.login(res); //重新调用
            }
          })
        }
      })
    },
  }
})