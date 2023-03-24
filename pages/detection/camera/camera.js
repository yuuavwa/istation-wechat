// pages/detection/camera/camera.js
const model = require('./model.js')
const app = getApp();
const dpr = wx.getSystemInfoSync().pixelRatio;

Page({

  /**
   * 页面的初始数据
   */
  data: {
    CameraBlockWidth: app.globalData.systemInfo.screenWidth,
    CameraBlockHeight: app.globalData.systemInfo.screenHeight - app.globalData.menuHeaderHeight,
    ImgBlockWidth: app.globalData.systemInfo.screenWidth,
    ImgBlockHeight: app.globalData.systemInfo.screenWidth*240/320,
    InPredicting: false,
    LiveCapture: false,
    ImgSRC: '/images/icon_camera.png',
    ImgCanvasWidth: 0,
    ImgCanvasHeight: 0,
    ImgCanvasLeft: 0,
    ImgCanvasTop: 0,
    DetectTitle: '',
    DetectName: '',
    DetectNum: 0,
    AlreadyDetected: false,
    BtnText: '开始探测',
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      DetectTitle: options.title,
      DetectName: options.name
    });
    this.execDetect();
  },

  execDetect(){
    
    let that = this;
    wx.chooseMedia({
      count: 1,
      mediaType: ['image','video'],
      sourceType: ['album', 'camera'],
      maxDuration: 30,
      camera: 'back',
      success: function (res) {
        // tempFilePath可以作为img标签的src属性显示图片
        const tempFilePath = res.tempFiles[0].tempFilePath
        that.setData({
          ImgSRC: tempFilePath
        }, () => {
          wx.getImageInfo({
            src: tempFilePath,
            success(res) {
              that.clearCanvas();
              console.log(res);
              let ImgWidth = res.width;
              let ImgHeight = res.height;
              console.log(`Image width:${ImgWidth},height:${ImgHeight}; Canvas width:${that.data.ImgCanvasWidth},height:${that.data.ImgCanvasHeight}`);
              let RatioWidth = that.data.ImgCanvasWidth / ImgWidth;
              let RatioHeight = that.data.ImgCanvasHeight / ImgHeight;
              let xOff = 0;
              let yOff = 0;
              // 图片宽高比例不变，取其中缩放幅度最大的，此时ratio最小
              if (RatioHeight > RatioWidth){
                RatioHeight = RatioWidth
                //缩放之后，width铺满了，height没有铺满，计算y偏移量
                yOff = (that.data.ImgCanvasHeight-ImgHeight*RatioHeight)/2;
              }else{
                RatioWidth = RatioHeight;
                // 此时width没有铺满，计算x偏移量
                xOff = (that.data.ImgCanvasWidth-ImgWidth*RatioWidth)/2;
              }
              console.log(RatioWidth, RatioHeight, xOff, yOff);
              that.setData({
                InPredicting: true,
                BtnText: '识别探测中...',
              });
              wx.uploadFile({
                filePath: tempFilePath,
                url: 'https://tt.addpcn.com:443/v1/object-detection/yolov5',
                name: 'image',
                success: function (res) {
                  const dRecs = JSON.parse(res.data)
                  let dobjs = [];
                  let CntNum = 0;
                  dRecs.forEach(recInfo => {
                    console.log("original recinfo:", recInfo);
                    if (recInfo.name!=that.data.DetectName){
                      return;  // in forEach return for continue
                    }
                    CntNum = CntNum + 1;
                    let xminCanvas = recInfo.xmin*RatioWidth;
                    let yminCanvas = recInfo.ymin*RatioHeight;
                    let xmaxCanvas = recInfo.xmax*RatioWidth;
                    let ymaxCanvas = recInfo.ymax*RatioHeight;
                    let xWidth = xmaxCanvas-xminCanvas;
                    let yHeight =  ymaxCanvas-yminCanvas;

                    // 宽高没铺满的时候，计算起始点xy偏移量，缩放后的宽高不变
                    // !!! 这里需要注意=+ 与 += 的区别，后端开发趟坑心累！
                    xminCanvas = xminCanvas + xOff;
                    yminCanvas = yminCanvas + yOff;
                    let dobj = {
                      bbox : [xminCanvas, yminCanvas, xWidth, yHeight],
                      score: recInfo.confidence,
                      class: recInfo.name,
                    };
                    dobjs.push(dobj);
                  });
                  console.log("name:", that.data.DetectName, ', number:', CntNum);
                  that.setData({
                    DetectNum: CntNum,
                    AlreadyDetected: true,
                    BtnText: '继续探测',
                    InPredicting: false,
                  }, ()=>{
                    console.log(dobjs);
                    that.drawRects(dobjs);
                  });
                },
                fail: function(res){
                  console.log(res);
                  that.setData({
                    BtnText: '继续探测',
                  });
                  wx.showModal({
                    title: "提示",
                    content: res,
                    success(res){
                      wx.reLaunch({
                        url: '/pages/detection/home/home',
                      })
                    }
                  })
                }
              });
              }
          });
        });
      },
      fail: function(res){
        console.log(res);
      }
    })
  },
  
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    this.initCanvas();
  },
  initCanvas(){
    let that = this;
    const query = wx.createSelectorQuery()
    query.select('#srcImg').boundingClientRect()
    query.exec(function(res) {
      console.log(res);
      const image = res[0]
      that.setData({
        ImgCanvasWidth: image.width,
        ImgCanvasHeight: image.height,
        ImgCanvasLeft: image.left,
        ImgCanvasTop: image.top
      });
    });
  },

  drawRects(dobjs){
    wx.createSelectorQuery()
    .select('#srcCanvas') // 在 WXML 中填入的 id
    .fields({ node: true, size: true })
    .exec((res) => {
        // Canvas 对象
        const canvas = res[0].node;
        // 渲染上下文
        const ctx = canvas.getContext('2d');
        // 这里设备像素一定要重新设置，否则画出来的线条位置不对！
        canvas.width = res[0].width * dpr;
        canvas.height = res[0].height * dpr;
        ctx.scale(dpr, dpr);
        model.drawBoxes(ctx, dobjs);
    });
  },

  clearCanvas(){
    wx.createSelectorQuery()
    .select('#srcCanvas') // 在 WXML 中填入的 id
    .fields({ node: true, size: true })
    .exec((res) => {
        // Canvas 对象
        const canvas = res[0].node;
        // 渲染上下文
        const ctx = canvas.getContext('2d');
        // 这里设备像素一定要重新设置，否则画出来的线条位置不对！
        canvas.width = res[0].width * dpr;
        canvas.height = res[0].height * dpr;
        ctx.clearRect(0,0,canvas.width, canvas.height);
    });
  },
  
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // console.log("on show now");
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