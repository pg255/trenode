const invalidPageNameCharacters = /[^A-Za-z0-9_-]/g;

export function sanitizePageName(pageName) {
	if (pageName == '') pageName = 'untitled';
	pageName.replace(invalidPageNameCharacters, '_');
	return pageName;
}

export class PageId {
	constructor(id) {
		this.id = id;
	}

	get id() {
		return this._id;
	}
	set id(id) {
		if (typeof id == 'string') {
			id = id.split('/');
		}
		if (!Array.isArray(id)) {
			this.id = [];
			return;
		}
		this._id = [];
		for (let page of id) {
			if (page == '') continue;
			this.id.push(sanitizePageName(page));
		}
	}

	get string() {
		return '/' + this._id.join('/');
	}
	set string(path) {
		this.id = path;
	}

	get name() {
		return this._id.at(-1);
	}
	set name(name) {
		this._id[this._id.length - 1] = sanitizePageName(name);
	}
}

export class NodeId {
	constructor(id) {
		this.id = id;
	}

	get id() {
		return this._id;
	}
	set id(id) {
		if (typeof id == 'string') {
			id = id.split(',');
		}
		if (!Array.isArray(id)) {
			this._id = [];
			return;
		}
		this._id = [];
		for (let node of id) {
			this.id.push(Number(node));
		}
	}

	get string() {
		return this._id.join(',');
	}

	add(index) {
		return new NodeId([...this._id, Number(index)]);
	}
}
