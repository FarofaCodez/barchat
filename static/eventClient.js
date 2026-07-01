/*
Keeps a WebSocket connection open to receive events (such as chat messages from other connected clients)
SPDX-License-Identifier: MIT
*/

const wsClient = new WebSocket("ws://127.0.0.1:3001");
wsClient.addEventListener("open", () => {
	wsClient.addEventListener("message", (message) => {
		const event = JSON.parse(message.data);
		if (event.type == "message") {
			const messageContent = JSON.parse(event.message).text;
			console.log(`${event.sender}: ${messageContent}`)
		}
	});
});
