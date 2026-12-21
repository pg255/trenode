import * as actions from './actions.js';
import * as memory from './memory.js';

import { PageId } from './model.js';
import { popup } from './popup.js';

async function acquireTreeLock() {
	return new Promise((resolve) => {
		navigator.locks.request('trenode-tree', { ifAvailable: true }, (lock) => {
			if (!lock) {
				resolve(false);
				return;
			}
			resolve(true);
			return new Promise(() => {});
		});
	});
}

if (!(await acquireTreeLock())) {
	popup('Trenode is already open in another tab or window', 'only one instance of Trenode can be open at once', 'reload', () => ( window.location.reload() ));
} else {
	actions.openPage(new PageId('/'));
	console.log(memory.currentPage, memory.currenPageId);
	actions.deletePage(new PageId('/'));
}
