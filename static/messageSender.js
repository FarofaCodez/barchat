/*
Provides functions and classes to help with sending messages
SPDX-License-Identifier: MIT
*/

/**
 * A *representation* of a message's content  
 * NOTE: A message's content != a message
 */
class MessageContent {
	constructor () {}
	/** Text for the message (required) */
	text = "";
	/** Attachments to add to the message (optional, up to 3) */
	attachments = [];

	/**
	 * Stringifies this MessageContent into a JSON string
	 * @returns {String} A JSON string matching this MessageContent
	 */
	stringify() {
		const object = {
			"text": this.text,
			"attachments": this.attachments
		}
		return JSON.stringify(object);
	}
}

/**
 * Performs checks (such as if there are too many attachments) and sends a message to the server
 * @param {MessageContent} content Content to post in the message
 */
async function sendMessage(content) {
	if (content.attachments.length > 3) {
		throw "Too many attachments";
	}

	fetch("/send", {
		"method": "post",
		"body": content.stringify(),
		"headers": {
			"Content-Type": "application/json"
		}
	}).then(
		(response) => {
			if (response.status != 204) {
				response.json().then(
					(data) => {
						const error = data.message;
						throw error;
					}
				)
			} else {
				return response;
			}
		}
	);
}
