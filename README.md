# 智创站 · AI 数智小程序

![主界面预览](doc/img/view-main.jpg)

## 项目简介

智创站是一款基于微信小程序的多模态 AI 体验应用，前端使用原生小程序能力并整合 ColorUI，自研自定义头部适配方案，后端则接入多项 AI 推理服务：

- **YOLOv5 视觉检测**：对人、车、羊、苹果等目标进行实时识别、分类与计数，交互逻辑见 `pages/detection/camera`。
- **ChatGPT 对话**：通过 `pages/creative/chat` 的长上下文策略，与大模型进行多轮交流。
- **Stable Diffusion 作画**：`pages/painting/home` 预留提示词输入入口，可通过后端 Stable Diffusion 服务生成 AI 图像。
