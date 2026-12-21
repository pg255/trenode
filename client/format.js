export function parseNodeContent(md) {
	let lines = md.split('\n');

	const frag = document.createDocumentFragment();

	for (let line of lines) {
		const headersize = (line.match(/^#{1,6} /) ?? [''])[0].length;

		const el = document.createElement(headersize == 0 ? 'div' : `h${headersize - 1}`);
		el.append(parseNodeContentLine(line.slice(headersize)));
		frag.append(el);
	}

	return frag;
}

const pageNameCheck = /^[\p{L}\p{M}\p{N}_ -]+$/u;

function parseNodeContentLine(line) {
	const frag = document.createDocumentFragment();
	let text = '';

	let started = false;
	let escaped = '';

	let previous = '';

	for (let c of line) {
		if (escaped) {
			previous = '';
			text += c;
			continue;
		}
		if (c == '\\') escaped = true;

		if (!started) {
			if (previous == '[' && c == '[') {
				text = text.slice(0, -1);
				frag.append(text);
				text = '';
				started = true;
				continue;
			}
		} else {
			if (previous == ']' && c == ']') {
				text = text.slice(0, -1);
				if (text != '' && pageNameCheck.test(text)) {
					const el = document.createElement('span');
					el.classList = 'pagelink';
					el.addEventListener('click', () => (openPage(text)));
					el.textContent = `[[${text}]]`;
					frag.append(el);
				} else {
					frag.append(`[[${text}]]`);
				}
				text = '';
				started = false;
				continue;
			}
		}

		previous = c;
		text += c;
	}

	if (text) frag.append(text);

	return frag;
}
