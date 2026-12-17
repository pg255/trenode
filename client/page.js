const version = 1;
var content = JSON.parse('{"version":1,"nodes":[{"content":"# Example","children":[{"content":"[[page]]"}]},{"content":"# header1","children":[{"content":"## header2","children":[{"content":"### header3","children":[{"content":"#### header4","children":[{"content":"##### header5","children":[{"content":"###### header6"}]}]}]}]}]}]}');

var pages = {};

var nodeidCounter;

function createNodes() {
	if (content.version != version) return alert(`Invalid version!\ntrenode version: ${version}\nfile version: ${content.version}`);

	const nodesContainer = document.getElementById('nodes');

	const frag = document.createDocumentFragment();

	nodeidCounter = 0;
	for (let node of content.nodes) {
		frag.append(createNodeElement(node));
	}

	nodesContainer.replaceChildren(frag);
}

function createNodeElement(node) {
	nodeidCounter++;
	const nodeContainer = document.createElement('div');
	nodeContainer.classList = 'node-container';

	const nodeElement = document.createElement('div');
	nodeElement.classList = 'node';
	nodeElement.addEventListener('click', () => {

	});

	const dot = document.createElement('div');
	dot.classList = 'dot';
	nodeElement.append(dot);

	const nodeContent = document.createElement('div');
	nodeContent.classList = 'node-content';
	nodeContent.append(parseMd(node.content));
	nodeElement.append(nodeContent);

	nodeContainer.append(nodeElement);

	if (node.children) {
		const childrenContainer = document.createElement('div');
		childrenContainer.classList = 'children-container';

		const childrenLine = document.createElement('div');
		childrenLine.classList = 'children-line';
		childrenContainer.append(childrenLine);

		const children = document.createElement('div');
		children.classList = 'children';
		for (let child of node.children) {
			children.append(createNodeElement(child));
		}
		childrenContainer.append(children);

		nodeContainer.append(childrenContainer);
	}

	return nodeContainer;
}

function parseMd(md) {
	let lines = md.split("\n");

	const frag = document.createDocumentFragment();

	for (let line of lines) {
		const headersize = (line.match(/^#{1,6} /) ?? [""])[0].length;

		const el = document.createElement(headersize == 0 ? "div" : `h${headersize - 1}`);
		el.append(parseLine(line.slice(headersize)));
		frag.append(el);
	}

	return frag;
}

const pageNameCheck = /^[\p{L}\p{M}\p{N}_ -]+$/u;

function parseLine(line) {
	const frag = document.createDocumentFragment();
	let text = "";

	let started = false;
	let escaped = "";

	let previous = "";

	for (let c of line) {
		if (escaped) {
			previous = "";
			text += c;
			continue;
		}
		if (c == "\\") escaped = true;

		if (!started) {
			if (previous == "[" && c == "[") {
				text = text.slice(0, -1);
				frag.append(text);
				text = "";
				started = true;
				continue;
			}
		} else {
			if (previous == "]" && c == "]") {
				text = text.slice(0, -1);
				if (text != "" && pageNameCheck.test(text)) {
					const el = document.createElement("span");
					el.classList = "pagelink";
					el.addEventListener("click", () => (openPage(text)));
					el.textContent = `[[${text}]]`;
					frag.append(el);
				} else {
					frag.append(`[[${text}]]`);
				}
				text = "";
				stared = false;
				continue;
			}
		}

		previous = c;
		text += c;
	}

	if (text) frag.append(text);

	return frag;
}

createNodes();
