let tabs;
let activeTab;
let tabAmount = 0;
const tabElemenets = new Map();
const tabContainer = document.getElementById('tabs');

function calculateTabAmount() {
	let old_amount = tabAmount;
	tabAmount = Math.max(Math.floor(window.innerWidth / 100), 1);
	return old_amount != tabAmount;
}

export function loadTabs() {
	const raw = localStorage.getItem('tabs');
	tabs = new Map(raw ? JSON.parse(raw) : [
		['1', { pagename: 'root', path: '/' }],
		['2', { pagename: '', path: '' }],
		['3', { pagename: '', path: '' }],
		['4', { pagename: '', path: '' }],
		['5', { pagename: '', path: '' }],
		['6', { pagename: '', path: '' }],
		['q', { pagename: '', path: '' }],
		['w', { pagename: '', path: '' }],
		['e', { pagename: '', path: '' }],
	]);

	activeTab = activeTab ? activeTab : tabs.keys().next().value;

	calculateTabAmount();
	createTabs();
}

function createTabs() {
	const frag = document.createDocumentFragment();
	tabElemenets.clear();

	let tabCount = tabAmount;

	for (const [id, t] of tabs) {
		if (tabCount <= 0) break;
		tabCount--;

		const tab = document.createElement('div');
		tab.className = 'tab';
		tab.classList.toggle('active', activeTab == id);
		tab.addEventListener('click', () => (openTab(id)));

		const number = document.createElement('span');
		number.className = 'number';
		number.textContent = id;

		const name = document.createElement('span');
		name.className = 'name';
		name.setAttribute('tab_id', id);
		name.textContent = t.pagename;

		tab.append(number, name);
		frag.append(tab);
		tabElemenets.set(id, { tab, name });
	}

	tabContainer.replaceChildren(frag);
}

addEventListener('storage', (e) => { if (e.key === 'tabs') loadTabs(); });
window.addEventListener("resize", () => { if (calculateTabAmount()) createTabs(); });

export function changeTab(id, path, pagename) {
	tabs.set(id, { pagename, path });
	tabElemenets.get(id).name.textContent = pagename;
	localStorage.setItem('tabs', JSON.stringify([...tabs]));
}

export function openTab(id) {
	activeTab = id;
	createTabs();
}

loadTabs();
