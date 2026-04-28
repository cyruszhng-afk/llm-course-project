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

4. 链接是公开可访问的 HTTPS 地址。
5. 仓库里没有 API Key、截图中的密钥或其他隐私信息。
