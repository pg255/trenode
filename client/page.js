import { parseNodeContent } from './format.js';
import { currentPage } from './memory.js';

import { pageFormatVersion } from './constants.js';
import { NodeId } from './model.js';
import { popup } from './popup.js';

const nodesContainer = document.getElementById('nodes');

export function render() {
	if (currentPage.version != pageFormatVersion) return popup('Invalid version', `trenode page version: ${pageFormatVersion}\nsaved page version: ${currentPage.version}`);

	const frag = document.createDocumentFragment();

	for (let i in currentPage.nodes) {
		frag.append(createNodeElement(currentPage.nodes[i], new NodeId([i])));
	}

	nodesContainer.replaceChildren(frag);
}

function createNodeElement(node, nodeId) {
	const nodeContainerElement = document.createElement('div');
	nodeContainerElement.classList = 'node-container';
	nodeContainerElement.setAttribute('nodeid', nodeId.string);

	const nodeElement = document.createElement('div');
	nodeElement.classList = 'node';
	nodeElement.addEventListener('click', () => {
	});

	const dotElement = document.createElement('div');
	dotElement.classList = 'dot';
	nodeElement.append(dotElement);

	const contentElement = document.createElement('div');
	contentElement.classList = 'content';
	contentElement.append(parseNodeContent(node.content));
	nodeElement.append(contentElement);

	nodeContainerElement.append(nodeElement);

	if (node.nodes) {
		const childrenContainerElement = document.createElement('div');
		childrenContainerElement.classList = 'children-container';

		const lineElement = document.createElement('div');
		lineElement.classList = 'line';
		childrenContainerElement.append(lineElement);

		const childrenElement = document.createElement('div');
		childrenElement.classList = 'children';
		for (let child in node.nodes) {
			childrenElement.append(createNodeElement(node.nodes[child], nodeId.add(child)));
		}
		childrenContainerElement.append(childrenElement);

		nodeContainerElement.append(childrenContainerElement);
	}

	return nodeContainerElement;
}
