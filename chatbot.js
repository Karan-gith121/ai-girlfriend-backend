// Append user message
function appendUserMessage(message) {
  const chatbox = document.getElementById("chatbox");
  const userMessage = document.createElement("div");
  userMessage.classList.add("user-message");
  userMessage.innerHTML = `
    <div class="mb-2">
      <div class="card-body">
        <p class="card-text">${message}</p>
      </div>
    </div>
  `;
  chatbox.appendChild(userMessage);
  chatbox.scrollTop = chatbox.scrollHeight;
}

// Append assistant message
function appendAssistantMessage(message) {
  const chatbox = document.getElementById("chatbox");
  const assistantMessage = document.createElement("div");
  assistantMessage.classList.add("assistant-message");
  assistantMessage.innerHTML = `
    <div class="mb-2">
      <div class="card-body">
        <span class="mwai-name">
          <div class="mwai-name-text" style="color:#ff4081;">
            💕 My AI Girlfriend
          </div>
        </span>
        <p class="card-text">${message}</p>
      </div>
    </div>
  `;
  chatbox.appendChild(assistantMessage);
  chatbox.scrollTop = chatbox.scrollHeight;
}

// Typing indicator
function showTypingIndicator() {
  const chatbox = document.getElementById("chatbox");
  const typingIndicator = document.createElement("div");
  typingIndicator.classList.add("typing-indicator");
  typingIndicator.id = "typing";
  typingIndicator.innerHTML = "Typing...";
  chatbox.appendChild(typingIndicator);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function hideTypingIndicator() {
  const typing = document.getElementById("typing");
  if (typing) typing.remove();
}

// Send message to backend
async function sendMessage() {
  const inputField = document.getElementById("user-input");
  const userInput = inputField.value.trim();
  if (userInput === "") return;

  appendUserMessage(userInput);
  inputField.value = "";
  showTypingIndicator();

  try {
    const response = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: userInput
      })
    });

    const data = await response.json();
    hideTypingIndicator();

    if (data.reply) {
      appendAssistantMessage(data.reply);
    } else {
      appendAssistantMessage("Something went wrong 😢");
    }

  } catch (error) {
    hideTypingIndicator();
    appendAssistantMessage("Server error 😢 Is backend running?");
    console.error(error);
  }
}

// Button click
document.getElementById("send-btn").addEventListener("click", sendMessage);

// Enter key
document.getElementById("user-input").addEventListener("keyup", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});