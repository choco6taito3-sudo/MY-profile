// チャットボットの基本動作（まずは見た目だけ動かす版）

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("chatbot-form");
  const input = document.getElementById("chatbot-input");
  const messages = document.getElementById("chatbot-messages");

  if (!form || !input || !messages) {
    console.warn("チャットボットの要素が見つかりません");
    return;
  }

  // メッセージを画面に追加する便利関数
  const addMessage = (text, sender = "user") => {
    const div = document.createElement("div");
    div.classList.add("chatbot__message");
    if (sender === "bot") {
      div.classList.add("chatbot__message--bot");
    } else {
      div.classList.add("chatbot__message--user");
    }
    div.innerHTML = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  };

  // フォーム送信時の処理
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    // 自分のメッセージを表示
    addMessage(text, "user");
    input.value = "";

    // とりあえずダミーの返信（Claude API接続前）
    addMessage("（ここにAIからの返事が表示される予定です）", "bot");
  });
});
