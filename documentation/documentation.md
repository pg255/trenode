# `PageId`

`PageId` is path to the page from root node. It can be in list form (`[ "mypage", "subpage" ]`) or string form (`"/mypage/subpage"`)

# `NodeId`

`NodeId` is path to a node. It can be in list form (`[ 1, 2 ]`) or string form (`"1.2"`). For example, NodeId `"1.2.2"` or `[ 1, 2, 2 ]` refences the second child of second child of the first node on the page.

NodeId can change every time nodes are created, moved or deleted.

# Tree

Tree is a collection of pages. Every tree has a root. In future you might be able to mount other trees to your tree, but there should always be only one tree per person.

# Page format

```jsonc
{
	"version": 1,

	"scroll": {
		"element": [1, 2, 3], // the NodeIdw of the element at the top of screen OR "title" or "path"
		"offset": 0.25 // fraction of how much of the element is already above the screen
	},
	
	// if a node is focused
	"mode": {
		"mode": "focus",
		"node": [1, 3, 2], // the focused node NodeId
		"start": 3, // caret start
		"end": 4 // caret end
	},

	// if nodes are selected
	"mode": {
		"mode": "selection",
		"node": [1, 3, 2], // NodeId of the parent node of selected nodes
		"start": 2, // selection start index
		"end": 4 // selection end index
	},

	// if nothing is focused or selected
	"mode": {
		"mode": "none"
	},

	"nodes": [
		{
			"content": "# this is a cool node", // node content
			"closed": false, // if closed == true the children are hidden
			"nodes": [
				// child nodes
			]
		}
	]
}
```

# Node formatting

First version of Trenode will only support following formatting.

- `# ` to `####### ` – headers with size h1 to h6
- `[[pagelink]]` – link to a page
- Adding a backslash (`\`) before a character will make it a normal character.
	- This can be used to escape markdown, for example `\[[abcdef]]` is not a link, because one of the link characters is preceeded with backslash, turning it into a normal character
	- To actually type a backslash, use `\\`

In future, I plan to build a more advanced parser, which will support these:

- `**text**` – **bold**
- `*italic*` – *italic*
- `__underlined__` – __underlined__
- `~~strike through~~` – ~~strike through~~
- `` `code` `` – `code`
- `==marked==` – <mark>marked</mark>
- `[https://trenode.prog255.dev](trenode)` – link
- `[[page link]]` – link to a **trenode** page
- `$$\frac{a}{b} = \sqrt{c}$$` – $\frac{a}{b} = \sqrt{c}$
- Adding a backslash (`\`) before a character will make it a normal character.
	- This can be used to escape markdown, for example `\[[abcdef]]` is not a link, because one of the link characters is preceeded with backslash, turning it into a normal character
	- To actually type a backslash, use `\\`

# `memory.js`

First version of Trenode will use Web Storage API to store the tree. Later I hope to add support for actual json files and web server.

- `currentPage` – Content of current page
- `currentPageId` – PageId of current page
- `loadPage(pageId)` – Loads a page to currentPage and currentPageId
- `savePage()` – If you are tring to save a page that is empty (meaning the only node it has is empty and it has no children) it will delete the page instead. Otherwise it will save the page. If page does not exist, it gets created. If the page parent does not exist, it gets created.

To rename or move a page, you need to delete the old one and create a new one.

# `page.js`

Every time the user creates, deletes, or moves a node, the whole page gets rerendered and new NodeIds can be assigned.

Every time the user changes nodes, changes mode, or switches page, the page will be saved. The page can be saved at maximum every 300ms, except for switching pages, then the page will be saved instantly).

## Actions

Actions are used to change anything about pages or trees.

### Node content
- `setNode(nodeId, content)`
- `saveNode(nodeId, content)`
- `getNode(nodeId)`

### Close State
- `setCloseState(nodeId, state)`
- `getCloseState(nodeId)`

### Node management
- `createNode(parentId, index, node)`
- `createNodes(parentId, index, nodes)`
- `deleteNode(nodeId)`
- `deleteNodes(parentId, start, finish)`
- `moveNode(orgin, destinationParent, destinationIndex)`
- `moveNodes(orginParent, orginStart, orginFinish, destinationParent, destinationIndex)`

### Mode
- `setMode(mode)`
- `setFocus(node, caretStart, caretFinish)`
- `setSelection(parent, start, finish)`
- `setNone()`
- `getMode()`

### Scroll
- `setScroll(element, offset)`
- `saveScroll(element, offset)`
- `getScroll(element, offset)`

### Pages
- `openPage(pageId)`
- `movePage(orginPageId, destinationPageId)`
- `renamePage(pageId, name)`
- `deletepage(pageId)`

## Tabs

Tabs are kind of like workspaces. There is a fixed amount of them (the amount depends on the screen size).

Every tab has
- `id` – the id of the tab. It will be displayed before the tabname
- `path` – the pagepath of the page opened in that tab
- `name` – the name of the tab, it will be the pagename by default
