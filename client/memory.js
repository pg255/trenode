import { getEmptyPage, emptyPage } from './constants.js';
import { error } from './popup.js';

function store(key, value) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch (err) {
		error('Error while saving', `key: ${key}\nerror: ${err.message}`);
	}
}

export let currentPage;
export let currentPageId;
export let pageStructure = {};

function loadPageStructure() {
	let raw = localStorage.getItem('trenode.pageStructure');
	if (raw) {
		try {
			pageStructure = JSON.parse(raw);
		} catch (err) {
			error('Error while parsing pageStructure', `error: ${err.message}`);
		}
	}
}
function savePageStructure() {
	store('trenode.pageStructure', JSON.stringify(pageStructure));
}

function pageExists(pageId) {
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
		if (cur == null || !Object.hasOwn(Object(cur), k)) return {};
		cur = cur[k];
	}
	return cur;
}

function isCurrentPageEmpty() {
	const { nodes } = currentPage;
	return nodes.length === 1 &&
		nodes[0].content === '' &&
		nodes[0].nodes.length === 0 &&
		Object.keys(childPagesOf(currentPageId)).length === 0;
}

let saveTimeout;

export function loadPage(pageId) {
	if (currentPageId) savePageNow();

	const raw = localStorage.getItem(`trenode.${pageId.string}`);
	let page;
	try {
		page = raw ? JSON.parse(raw) : getEmptyPage();
	} catch (err) {
		error('Error while parsing page', `pageId: ${pageId.string}\nerror: ${err.message}`);
	}

	currentPageId = pageId;
	currentPage = page;
}

export function savePage() {
	if (!saveTimeout) saveTimeout = setTimeout(savePageNow, 100);
}

function savePageNow() {
	clearTimeout(saveTimeout);
	saveTimeout = undefined;

	if (isCurrentPageEmpty()) {
		localStorage.removeItem(`trenode.${currentPageId.string}`);

		if (pageExists(currentPageId)) {
			let parent = pageStructure;
			for (const k of currentPageId.id.slice(0, -1)) parent = parent[k];
			delete parent[currentPageId.id.at(-1)];
			savePageStructure();
		}
		return;
	}

	let cur = pageStructure;
	let trailPath = [];
	for (const k of currentPageId.id) {
		trailPath.push(k);
		if (!Object.hasOwn(cur, k)) {
			cur[k] = {};
			const key = `trenode.${trailPath.join('/')}`;
			if (localStorage.getItem(key) === null) store(key, emptyPage);
		}
		cur = cur[k];
	}

	store(`trenode.${currentPageId.string}`, JSON.stringify(currentPage));
	savePageStructure();
}

loadPageStructure();
