import { error } from './popup.js';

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
	error('Trenode is already open in another tab or window', 'only one instance of Trenode can be open at once');
}

import * as actions from './actions.js';
