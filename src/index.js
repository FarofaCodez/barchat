/*
Serves the main web app, API and event server to clients
SPDX-License-Identifier: MIT
*/
// Just usual Express.js stuff, nothing special
import express from 'express';
import { WebSocketServer } from 'ws';
const app = express();

app.use(express.static("static"));
app.use(express.json({
	"type": "application/json"
}));

/**
 * The server-side *representation* of a message's content  
 * NOTE: A message's content != a message
 */
class MessageContent {
	/** Text for the message (required) */
	text = "";
	/** Attachments to add to the message (optional, up to 3) */
	attachments = [];

	constructor (obj) {
		const object = obj;

		this.text = object.text;
		this.attachments = object.attachments;
	}
}

const wsClients = [];

const wss = new WebSocketServer({port: 3001});
wss.on("connection", (connection) => {
	wsClients.push(connection);
	connection.on("message", () => {
		connection.send(JSON.stringify({
			"type": "error",
			"error": "This connection is only for receiving events"
		}));
	});
});

/**
 * Receives a message, parses it,  
 * and then uses WebSocket  
 * to send to all other connected clients
 * @param {express.Request} request 
 * @param {express.Response} response 
 */
function sendMessageHandler(request, response) {
	const body = request.body;
	console.debug(body);

	const content = new MessageContent(body);
	if (content.attachments.length > 3) {
		return JSON.stringify({
			"type": "error",
			"error": "Too many attachments (only up to 3 are allowed)"
		});
	}

	const message = {
		"type": "message",
		"message": JSON.stringify(body),
		"sender": request.ip,
	}

	wsClients.forEach(client => {
		client.send(JSON.stringify(message));
	});

	response.status(204).send("No Content");
}
app.post("/send", sendMessageHandler);

app.listen(3000, () => {
	console.log("HTTP`server listening on port 3000");
	console.log("WebSocket event server listening on port 3001");
});
