/*
Helpers for the console-based interface
SPDX-License-Identifier: MIT
*/

/**
 * Create a MessageContent object to send
 * @param {String} text The text for the message
 */
function createMessage(text) {
	const messageContent = new MessageContent();
	messageContent.text = text;

	return messageContent;
}

/**
 * Chains createMessage and sendMessage together
 */
function send(text) {
	const messageContent = createMessage(text);
	return sendMessage(messageContent);
}
