# GenkiPlay · 可交互官网原型

[单局挑战 A](https://genki-life.github.io/genkiplay-website/#a) · [状态推荐 B](https://genki-life.github.io/genkiplay-website/#b) · [好友接力 C](https://genki-life.github.io/genkiplay-website/#c)

GitHub Pages 从本分支的 `/docs` 发布。根目录的 Coming soon 页面保留原样。网页纯静态，字体、插画及二维码生成脚本都随站点提供，无需服务端生成邀请链接。

- 触屏或键盘即可试玩。Desk Freeze 和 Cover for Me 在支持的 HTTPS 浏览器和 localhost 上可选用摄像头。视频仅在本机做画面变化检测，不评估姿势，不上传画面。
- 好友接力默认展示 Milo 的示例。完成一局后点击 Invite a friend，发送含场次和个人六格结果的链接或二维码。接力者打开后可异步补位，合并成绩显示在接力者设备上，不自动回传给发起者。
- 本地预览用 Node.js 运行 `npm ci` 和 `npm start`，打开 http://localhost:4871/ 。如端口被占用，运行 `PORT=4872 npm start`。本地服务器会监听局域网，在可信网络使用。HTTP 局域网地址仅支持触屏和键盘。
- `npm test` 检查脚本语法。运行 `npm run vendor` 可从锁定的 qrcode-generator 包重新复制浏览器脚本。字体许可证在 docs/fonts/ 中。
