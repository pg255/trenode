import * as memory from './memory.js';
import * as page from './page.js';

import { PageId, NodeId } from './model.js';
import { popup } from './popup.js';

export function openPage(pageId) {
	if (memory.currentPageId) memory.savePage();
	memory.loadPage(pageId);
	page.render();
}
