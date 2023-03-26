// pages/creative/chat/chat.js

const app = getApp();
const FullScrollViewHeight = app.globalData.systemInfo.screenHeight - app.globalData.menuHeaderHeight - 100*wx.getSystemInfoSync().windowWidth/750;


Page({

  /**
   * 页面的初始数据
   */
  data: {
    InputBottom: 0,
    ScrollViewHeight: FullScrollViewHeight,
    ScrollTop: 0,
    text: '',
    pastContext: '',
    chatList: [
      {type:'normal', user:'bot', message:'很高兴认识你'},
    ]
  },
  InputFocus(e) {
    this.setData({
      InputBottom: e.detail.height,
      ScrollViewHeight: FullScrollViewHeight - e.detail.height,
    }, ()=>{
      this.updateScrollTop();
    })
  },
  InputBlur(e) {
    this.setData({
      InputBottom: 0,
      ScrollViewHeight: FullScrollViewHeight,
    },()=>{
      this.updateScrollTop();
    })
  },
  ResendMsg(e){
    let message = e.currentTarget.dataset.msgtext;
    let idx = e.currentTarget.dataset.msgid;
    let chatList = this.data.chatList;
    if (chatList.length > 0 && chatList[idx].type == 'abnormal') {
      chatList.splice(idx, 1);
    }
    this.setData({chatList: chatList});
    return this.execChat(message);
  },
  execChat: function(message){
    if (message=="" || message.length==0 || message.trim()==""){
      return
    }
    let prompt = this.data.pastContext + message
    let chatList = this.data.chatList;

    chatList.push({type: 'sending', user: 'me', message: message});
    // chatList.push({type: 'typing', user: 'bot', message: '输入中...'});
    this.setData({
      inSending: true,
      text: '',
      chatList: chatList
    }, ()=>{
      let successRes = null;
      let failRes = null;
      this.updateScrollTop();
      console.log(prompt);
      wx.request({
        url: 'https://tt.addpcn.com:443/message',
        method: 'POST',
        dataType: 'json',
        data: {
          msg: prompt,
        },
        // header: {
        //   cookie: 'sticky=' + this.data.conversationCookie,
        //   Authorization: 'Bearer ' + app.globalData.user.token,
        // },
        success: (res) => { 
          successRes = res; 
          
        },
        fail: (err) => {
          failRes = err;
          
        },
        complete: () => {
          if (successRes) {
            console.log('success res:', successRes);
            let resp_msg = successRes?.data?.resmsg?.choices[0]?.message?.content;
            if (resp_msg != undefined){
              if (chatList.length > 0 && chatList[chatList.length-1].type == 'sending') {
                chatList.pop();
              }
              chatList.push({type: 'normal', user: 'me', message: message});
              chatList.push({type: 'normal', user: 'bot', message: successRes?.data?.resmsg?.choices[0]?.message?.content || '网络异常，请重新发送'});
              this.setData({
                pastContext: prompt + '\n' + resp_msg + '\n'
              });
            }else{
              // return but failed
              if (chatList.length > 0 && chatList[chatList.length-1].type == 'sending') {
                chatList.pop();
              }
              chatList.push({type: 'abnormal', user: 'me', message: message});
            }
          } else {
            // just request failed
            console.log('fail res:', failRes);
            if (chatList.length > 0 && chatList[chatList.length-1].type == 'sending') {
              chatList.pop();
            }
            chatList.push({type: 'abnormal', user: 'me', message: message});
          }
          // if (chatList.length > 0 && chatList[chatList.length-1].type == 'typing') {
          //   chatList.pop();
          // }
          // chatList.push({type: 'normal', user: 'bot', message: successRes?.data?.resmsg?.choices[0]?.message?.content || '网络异常，请重新发送'});

          this.setData({
            chatList: chatList,
            text: ''
          },()=>{
            this.updateScrollTop();
          });
        },
      })
    })
  },

  InputConfirm(e){
    console.log(e);
    let message = e.detail.value;
    return this.execChat(message);
  },

  updateScrollTop: function () {
    this.setData({
      ScrollTop: this.data.chatList.length * 1000,
    });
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