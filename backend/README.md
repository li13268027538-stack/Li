# 文本 AI 后端第一阶段
需要 Node.js 20+。设置服务器环境变量 GEMINI_API_KEY，运行 npm install 和 npm start，将部署后的 HTTPS 根地址填入 App 设置。
接口：GET /health、POST /api/script/adapt、POST /api/characters/generate、POST /api/storyboards/generate。
图片和视频接口尚未接入。正式公开部署前必须增加用户鉴权、速率限制、费用限额和日志脱敏。API Key 绝不能写入 APK。