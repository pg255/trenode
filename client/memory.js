import { getEmptyPage, emptyPage, pageFormatVersion } from './constants.js';
import { error } from './popup.js';


function setItem(key, value) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch (err) {
		error('Error while saving', `key: ${key}\nerror: ${err.message}`);
	}
}

function getItem(key, defaultValue) {
	try {
		let raw = localStorage.getItem(key);
		return raw ? JSON.parse(raw) : defaultValue;
	} catch (err) {
		error('Error while reading', `key: ${key}\nerror: ${err.message}`);
	}
}

function removeItem(key) {
	try {
		localStorage.removeItem(key);
	} catch (err) {
		error('Error while removing', `key: ${key}\nerror: ${err.message}`);
	}
}

function itemExists(key) {
	try {
		return localStorage.getItem(key) !== null;
	} catch (err) {
		error('Error while reading', `key: ${key}\nerror: ${err.message}`);
	}
}


export let currentPage;
export let currentPageId;
let pageStructure;


function loadPageStructure() {
	pageStructure = getItem('trenode.pageStructure', {});
	if (pageStructure === null || typeof pageStructure !== 'object') error('PageStructure is not a valid object', `page type: ${typeof page}\npage: ${page}`);
}

function savePageStructure() {
	setItem('trenode.pageStructure', pageStructure);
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


export function loadPage(pageId) {
	if (currentPageId) savePageNow();

	const page = getItem(`trenode.page.${pageId.string}`, getEmptyPage());

	if (page === null || typeof page !== 'object') error('Page is not a valid object', `page type: ${typeof page}\npage: ${page}`);
	if (page?.version != pageFormatVersion) error('Invalid version', `trenode page version: ${pageFormatVersion}\nsaved page version: ${page.version}`);
	if (!Array.isArray(page.nodes) || !page.nodes.length) error('Page does not have any nodes', `${JSON.stringiy(page, null, '    ')}`);

	currentPageId = pageId;
	currentPage = page;
}

let saveTimeout;

addEventListener('pagehide', () => { if (saveTimeout) savePageNow(); });

export function savePage() {
	if (!saveTimeout) saveTimeout = setTimeout(savePageNow, 100);
}

function savePageNow() {
	clearTimeout(saveTimeout);
	saveTimeout = undefined;

	if (isCurrentPageEmpty()) {
		removeItem(`trenode.page.${currentPageId.string}`);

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
			const key = `trenode.page.${trailPath.join('/')}`;
			if (!itemExists(key)) setItem(key, emptyPage);
		}
		cur = cur[k];
	}

	setItem(`trenode.page.${currentPageId.string}`, currentPage);
	savePageStructure();
}


loadPageStructure();
