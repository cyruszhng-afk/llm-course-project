# Qwen 多轮对话助手

一个纯前端静态网页，使用阿里云百炼 OpenAI 兼容接口调用 `qwen3.6-plus`，支持多轮连续对话，适合作为本次 LLM 应用制作与部署作业的提交项目。

## 已实现功能

- 页面标题与使用说明
- API Key 输入框
- 多轮对话消息区
- 加载中提示
- 错误提示
- 清空会话按钮
- 三个快捷提问按钮
- GitHub Pages 友好的静态文件结构

## 项目文件

- `index.html`：页面结构
- `styles.css`：页面样式
- `script.js`：对话逻辑与 API 调用
- `.gitignore`：忽略本地密钥文件与预览图片

## 本地使用

直接打开 `index.html` 即可预览页面。

使用时请注意：

1. 在页面中手动输入你自己的阿里云百炼 API Key。
2. API Key 只保存在当前页面内存中，刷新页面后不会保留。
3. 不要把 API Key 写进 HTML、JavaScript、截图或 GitHub 仓库。

## 接口配置

- 模型：`qwen3.6-plus`
- 官方兼容接口：`https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions`

请不要使用你导出文件里的自定义 `openAiCompatible` 域名。当前浏览器环境下该域名证书不匹配，无法作为公开静态网页接口地址使用。

## 部署到 GitHub Pages

1. 在 GitHub 上创建一个新的仓库。
2. 把当前文件夹里的项目文件推送到仓库。
3. 在 GitHub 仓库进入 `Settings > Pages`。
4. 在 `Build and deployment` 中选择 `Deploy from a branch`。
5. 选择 `main` 分支和根目录 `/`。
6. 保存后等待 GitHub Pages 生成公开链接。

生成链接后，项目通常会发布到：

- `https://你的用户名.github.io/仓库名/`

## 如果你要绑定自己的阿里云域名

1. 在仓库根目录新增一个名为 `CNAME` 的文件，内容写你的域名，例如：`chat.yourdomain.com`
2. 在阿里云云解析 DNS 中添加一条 `CNAME` 记录，指向你的 GitHub Pages 地址。
3. 等待 GitHub Pages 检查 DNS 并自动签发 HTTPS 证书。

## 提交前检查

1. 页面能正常打开。
2. 输入 API Key 后模型能成功回复。
3. 多轮追问时模型能结合上文继续回答。
4. 链接是公开可访问的 HTTPS 地址。
5. 仓库里没有 API Key、截图中的密钥或其他隐私信息。