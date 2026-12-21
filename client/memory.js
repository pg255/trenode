import { emptyPage } from './constants.js';

export let currentPage = false;
export let currentPageId = false;
export let pageStructure = {};

function loadPageStructure() {
	let raw = localStorage.getItem('trenode.pageStructure');
	if (raw) pageStructure = JSON.parse(raw);
}
function savePageStructure() {
	localStorage.setItem('trenode.pageStructure', JSON.stringify(pageStructure));
}

function isCurrentPageEmpty() {
	return currentPage.nodes.length == 1 && currentPage.nodes[0].content == '' && currentPage.nodes[0].nodes.length == 0 && childPagesOf(currentpage).length > 0;
}

export function pageExists(pageId) {
	let cur = pageStructure;
	for (const k of pageId.id) {
		if (cur == null || !Object.hasOwn(Object(cur), k)) return false;
		cur = cur[k];
	}
	return true;
}

function childPagesOf(pageId) {
	let cur = pageStructure;
	for (const k of pageId.id) {
		if (cur == null || !Object.hasOwn(Object(cur), k)) return undefined;
		cur = cur[k];
	}
	return cur;
}

export function loadPage(pageId) {
	currentPageId = pageId;
	let raw = localStorage.getItem(`trenode.${pageId.string}`);
	currentPage = raw ? JSON.parse(raw) : emptyPage;
}

export function savePage() {
	if (isCurrentPageEmpty()) {
		localStorage.removeItem(`trenode.${pageId.string}`);

		let cur = pageStructure;
		for (const k of pageId.id.slice(0, -1)) {
			if (k == pageId.id.at(-2)) delete cur[pageId.id.at(-1)];
			if (cur == null || !Object.hasOwn(Object(cur), k)) break;
			cur = cur[k];
		}

		return;
	}

	let cur = pageStructure;
	let trailPath = [];
	for (const k of currentPageId.id) {
		trailPath.push(k);
		if (!Object.hasOwn(cur, k)) {
			cur[k] = {};
			localStorage.setItem(`trenode.${trailPath.join('/')}`, JSON.stringify(emptyPage));
		}
		cur = cur[k];
	}

	localStorage.setItem(`trenode.${currentPageId.string}`, JSON.stringify(currentPage));
	savePageStructure();
}

loadPageStructure();
