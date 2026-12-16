const version = 1;
var content = JSON.parse('{"version":1,"nodes":[{"content":"# Example","children":[{"content":"==Hello== **world**!"},{"content":"*Cool* `code`!"},{"content":"__yes__ ~~no~~"},{"content":"[[page]]"}]},{"content":"# header1","children":[{"content":"## header2","children":[{"content":"### header3","children":[{"content":"#### header4","children":[{"content":"##### header5","children":[{"content":"###### header6"}]}]}]}]}]}]}');

function createNodes() {
	if (content.version != version) return alert(`Invalid version!\ntrenode version: ${version}\nfile version: ${content.version}`);

	const nodesContainer = document.getElementById('nodes');

	const frag = document.createDocumentFragment();

	for (let node of content.nodes) {
		frag.append(createNodeElement(node));
	}

	nodesContainer.replaceChildren(frag);
}

function createNodeElement(node) {
	console.log(node);
	const nodeContainer = document.createElement('div');
	nodeContainer.classList = 'node-container';

	const nodeElement = document.createElement('div');
	nodeElement.classList = 'node';

	const dot = document.createElement('div');
	dot.classList = 'dot';
	nodeElement.append(dot);

	const nodeContent = document.createElement('div');
	nodeContent.classList = 'node-content';
	nodeContent.textContent = node.content;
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

function parseMd() {

}
