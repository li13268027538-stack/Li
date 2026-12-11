# 安卓手机云端编译 APK

1. 打开仓库顶部 Actions。
2. 选择 Build Android APK。
3. 点击 Run workflow，再点击绿色确认按钮。
4. 等待任务完成，进入运行记录底部的 Artifacts。
5. 下载 JellyfishMobile-debug-apk，解压后安装 app-debug.apk。

当前版本提供手机界面、本地项目/人物/分镜记录和 JSON 导出。AI 文本后端需单独部署并配置服务地址；图片和视频生成尚未接入。不要把 API Key 放进 APK 或公开仓库。