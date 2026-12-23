const popupContainerElement = document.getElementById('popup-container');
const titleElement = document.getElementById('popup-title');
const messageElement = document.getElementById('popup-message');
const buttonElement = document.getElementById('popup-button');

let popupQueue = [];
let popupOpen = false;

function renderPopup() {
	if (popupQueue.length === 0) {
		popupOpen = false;
		popupContainerElement.style.display = 'none';
		return;
	}
	popupContainerElement.style.display = 'flex';
	titleElement.textContent = popupQueue[0].title;
	messageElement.replaceChildren();
	let lines = popupQueue[0].message.split('\n');
	for (let line of lines) {
		const lineElement = document.createElement('div');
		lineElement.textContent = line;
		messageElement.append(lineElement);
	}
	buttonElement.textContent = popupQueue[0].buttonText;
	buttonElement.addEventListener('click', popupQueue[0].onclick);
}

export function closePopup() {
	popupQueue.shift();
	renderPopup();
}

export function popup(title = '', message = '', buttonText = 'close', onclick = closePopup) {
	popupQueue.push({ title, message, buttonText, onclick });
	if (!popupOpen) renderPopup();
}

export function error(title = '', message = '', buttonText, onclick) {
	popup(title, message, buttonText, onclick);
	throw new Error(`error: ${title}\n\n${message}`);
	// this will later add an option to download user data
}
