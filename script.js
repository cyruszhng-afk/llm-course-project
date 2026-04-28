const MODEL_NAME = "qwen3.6-plus";
const API_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";
const SYSTEM_PROMPT =
  "你是一个清晰、耐心的中文学习与通用问答助手。回答时优先结构化表达，并且在多轮对话中延续上下文。";

const state = {
  messages: [],
  isLoading: false,
  error: "",
};

const chatList = document.querySelector("#chatList");
const statusBanner = document.querySelector("#statusBanner");
const apiKeyInput = document.querySelector("#apiKeyInput");
const promptInput = document.querySelector("#promptInput");
const composerForm = document.querySelector("#composerForm");
const sendButton = document.querySelector("#sendButton");
const clearButton = document.querySelector("#clearButton");
const toggleKeyButton = document.querySelector("#toggleKeyButton");
const promptChips = document.querySelectorAll(".prompt-chip");

function renderConversation() {
  chatList.replaceChildren();

  const welcomeCard = document.createElement("section");
  welcomeCard.className = "welcome-card";
  welcomeCard.innerHTML = `
    <span class="message-meta">Assistant Ready</span>
    <h3>开始一段连续对话</h3>
    <p>你可以先问一个问题，再继续追问“更简短一点”“换个角度解释”“给我一个执行清单”等，模型会保留本轮上下文。</p>
  `;
  chatList.append(welcomeCard);

  for (const message of state.messages) {
    chatList.append(createMessageElement(message));
  }

  if (state.isLoading) {
    const loadingMessage = document.createElement("article");
    loadingMessage.className = "message message--assistant";
    loadingMessage.innerHTML = `
      <span class="message-meta">Qwen 正在思考</span>
      <div class="loading-bubble" aria-hidden="true">
        <span class="loading-dot"></span>
        <span class="loading-dot"></span>
        <span class="loading-dot"></span>
      </div>
    `;
    chatList.append(loadingMessage);
  }

  requestAnimationFrame(() => {
    chatList.scrollTop = chatList.scrollHeight;
  });
}

function createMessageElement(message) {
  const article = document.createElement("article");
  article.className = `message message--${message.role}`;

  const meta = document.createElement("span");
  meta.className = "message-meta";
  meta.textContent = message.role === "user" ? "You" : "Qwen";

  const content = document.createElement("div");
  content.textContent = stringifyMessageContent(message.content);

  article.append(meta, content);
  return article;
}

function stringifyMessageContent(content) {
  if (typeof content === "string") {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") {
          return part;
        }

        if (part && typeof part.text === "string") {
          return part.text;
        }

        if (part && typeof part.content === "string") {
          return part.content;
        }

        return "";
      })
      .join("\n");
  }

  return "";
}

function renderStatus() {
  statusBanner.textContent = "";
  statusBanner.classList.remove("is-error");

  if (state.error) {
    statusBanner.textContent = state.error;
    statusBanner.classList.add("is-error");
    return;
  }

  if (state.isLoading) {
    statusBanner.textContent = "Qwen 正在生成回复，请稍候...";
    return;
  }

  statusBanner.textContent = state.messages.length
    ? `本轮会话共 ${Math.ceil(state.messages.length / 2)} 轮，可以继续追问。`
    : "当前还没有对话，先发送第一条消息。";
}

function renderControls() {
  const hasPrompt = Boolean(promptInput.value.trim());
  sendButton.disabled = state.isLoading || !hasPrompt;
  clearButton.disabled = state.isLoading || state.messages.length === 0;
}

function render() {
  renderConversation();
  renderStatus();
  renderControls();
}

async function handleSubmit(event) {
  event.preventDefault();

  if (state.isLoading) {
    return;
  }

  const apiKey = apiKeyInput.value.trim();
  const prompt = promptInput.value.trim();

  if (!apiKey) {
    state.error = "请先输入阿里云百炼 API Key。";
    renderStatus();
    apiKeyInput.focus();
    return;
  }

  if (!prompt) {
    state.error = "请输入你想发送的问题。";
    renderStatus();
    promptInput.focus();
    return;
  }

  state.error = "";
  state.isLoading = true;
  state.messages.push({ role: "user", content: prompt });
  promptInput.value = "";
  render();

  try {
    const assistantMessage = await requestChatCompletion(apiKey, state.messages);
    state.messages.push({ role: "assistant", content: assistantMessage });
  } catch (error) {
    state.error = error instanceof Error ? error.message : "请求失败，请稍后重试。";
  } finally {
    state.isLoading = false;
    render();
  }
}

async function requestChatCompletion(apiKey, conversation) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL_NAME,
      temperature: 0.7,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...conversation],
    }),
  });

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new Error(message || `请求失败，状态码 ${response.status}`);
  }

  const data = await response.json();
  const messageContent = data?.choices?.[0]?.message?.content;
  const text = stringifyMessageContent(messageContent).trim();

  if (!text) {
    throw new Error("模型已返回响应，但没有可显示的文本内容。请重试一次。");
  }

  return text;
}

async function extractErrorMessage(response) {
  try {
    const data = await response.json();
    return data?.error?.message || data?.message || "接口返回错误。";
  } catch {
    return response.statusText || "接口返回错误。";
  }
}

function handleClearConversation() {
  if (state.isLoading) {
    return;
  }

  state.messages = [];
  state.error = "";
  promptInput.value = "";
  render();
  promptInput.focus();
}

function toggleApiKeyVisibility() {
  const isPassword = apiKeyInput.type === "password";
  apiKeyInput.type = isPassword ? "text" : "password";
  toggleKeyButton.textContent = isPassword ? "隐藏" : "显示";
}

function handlePromptKeydown(event) {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    composerForm.requestSubmit();
  }
}

function handlePromptChipClick(event) {
  const prompt = event.currentTarget.dataset.prompt;
  if (!prompt) {
    return;
  }

  promptInput.value = prompt;
  state.error = "";
  render();
  promptInput.focus();
}

composerForm.addEventListener("submit", handleSubmit);
clearButton.addEventListener("click", handleClearConversation);
toggleKeyButton.addEventListener("click", toggleApiKeyVisibility);
promptInput.addEventListener("input", renderControls);
promptInput.addEventListener("keydown", handlePromptKeydown);

for (const chip of promptChips) {
  chip.addEventListener("click", handlePromptChipClick);
}

render();