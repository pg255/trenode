# Tree

Tree is a collection of pages. Every tree has a root. In future you might be able to mount other trees to your tree, but there should always be only one tree per person.

# Page structure

`nodeid` is a list of indexes. For example, `[3, 6, 2]` or `"3,6,2"` is the second children of the sixth children of the thrid node on the page. `nodeid` can be changed every time the user creates, deletes or moves a node.

```jsonc
{
	"pageVersion": 1,

	"scroll": {
		"scrolledElement": [1, 2, 3], // the nodeid of the element at the top of screen OR "title" or "path"
		"scrollOffset": 0.25 // fraction of how much of the scrolledElement is already above the screen
	},
	
	// if a node is focused
	"mode": {
		"mode": "focus",
		"node": [1, 3, 2], // the focused node
		"start": 3, // caret start
		"end": 4 // caret end
	},

	// if nodes are selected
	"mode": {
		"mode": "selection",
		"node": [1, 3, 2], // the parent node of selected nodes
		"start": 2, // selection start index
		"end": 4 // selection end index
	},

	// if nothing is focused or selected
	"mode": {
		"mode": "none"
	},

	"children": [
		{
			"content": "# this is a cool node", // node content
			"closed": false, // if closed == true the children are hidden
			"children": [
				// child nodes
			]
		}
	]
}
```

# `format.js`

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

`memory.js` needs to have these three functions:
- `getPage(pagepath)` – returns the content of a page
- `savePage(pagepath, content)` – saves the page. If the page does not exist, it creates it. If the content is empty string or the only node on the page is empty, the page will also get deleted.
- `list(pagepath)` – lists all children of that page

To rename or move a page, you need to delete the old one and create a new one.

# `page.js`

Every time a user creates, deletes or moves a node, the whole page gets rerendered and new ids are assigned.

Every time a user changes anything or switches pages, the page will be saved to memory. (the page can be saved at maximum every 300ms, except when switching pages, then the page will be saved instantly)

There are different actions, which change the content. Action will later be used to build a undo tree.

## Actions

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
- `openPage(pagepath)`
- `movePage(orginpath, destinationpath)`
- `deletepage(pagepath)`

## Tabs

Tabs are kind of like workspaces. There is a fixed amount of them (the amount depends on the screen size).

Every tab has
- `id` – the id of the tab. It will be displayed before the tabname
- `path` – the pagepath of the page opened in that tab
- `name` – the name of the tab, it will be the pagename by default
