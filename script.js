const messagesElement = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

// 创建 WebSocket 连接
const socket = new WebSocket('ws://your-websocket-server-url');

socket.onmessage = function(event) {
    const message = document.createElement('div');
    message.textContent = event.data;
    messagesElement.appendChild(message);
    messagesElement.scrollTop = messagesElement.scrollHeight; // 滚动到底部
};

sendButton.onclick = function() {
    const message = messageInput.value;
    if (message) {
        socket.send(message);
        messageInput.value = ''; // 清空输入框
    }
};

// 允许按下回车键发送消息
messageInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendButton.click();
    }
});