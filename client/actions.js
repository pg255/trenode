import * as memory from './memory.js';
import * as page from './page.js';

import { PageId, NodeId } from './model.js';
import { emptyPage } from './constants.js';
import { popup } from './popup.js';

export function openPage(pageId) {
	if (memory.currentPageId) memory.savePageNow();
	memory.loadPage(pageId);
	page.render();
}

export function clearPage() {
	if (!memory.currentPageId) return ;
	memory.currentPage = emptyPage;
	memory.savePageNow();
}

export function movePage(newPageId) {
	if (!memory.currentPageId) return false;
	if (memory.pageExists(newPageId)) return 'Page exists';

	const page = memory.currentPage;
	memory.currentPage = emptyPage;
	memory.savePageNow();
	memory.currentPageId = newPageId;
	memory.currentPage = page;
	memory.savePageNow();
}
