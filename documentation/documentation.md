# plan

## Tree

Tree is a collection of pages. Every tree has a root. In future you might be able to mount other trees to your tree, but there should always be only one tree per person.

## Page structure

`nodeid` is a list of indexes. For example, `[3, 6, 2]` or `"3,6,2"` is the second children of the sixth children of the thrid node on the page. `nodeid` can be changed every time the user creates, deletes or moves a node.

A page includes the following (written in json)
- `pageVersion` – the version of the page (in case the page structure will ever change)
- `selectionStart` – nodeid of the first selected node in selection or the nodeid of focused node. If there aren't any nodes selected or focused, the value will be false.
- `selectionEnd` – the nodeid of the last selected node or the nodeid of the focused node. If there aren't ant nodes selected or focused, the value will be `false`.
- `caretStart` – the start of selection in focused node. If no nodes are focused, the value of this will be `false`.
- `caretEnd` – the end of selection in focused node. If no nodes are focused, the value of this will be `false`.
- `scrolledNode` – the nodeid of the node at the top of screen. If the title is located at the top of screen, the value will be `"title"`. If the path is at the top of screen, the value will be `"path"`.
- `scrolledNodeOffset` – fraction of how much of `scrolledNode` is already above the screen.
- `nodes` – list of nodes 
	- for every node..
		- `content` – content of the node (string)
		- `closed` – boolean, whether the node is closed
		- `children` – list of children nodes
			- more nodes..

## Memory

First version of Trenode will use Web Storage API to store the tree. Later I hope to add support for actual json files and web server.

`memory.js` needs to have these three functions:
- `getPage(pagepath)` – returns the page content
- `savePage(pagepath, content)` – saves the page
- `list(pagepath)` – lists all children of that page

## Markdown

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

## Page editing

Every time a user creates, deletes or moves a node, the whole page gets rerendered and new ids are assigned.

Every time a user changes anything or switches pages, the page will be saved to memory. (the page can be saved at maximum every 300ms, except when switching pages, then the page will be saved instantly)

There are different actions, which change the content. Action will later be used to build a undo tree.

- `setNode(node, content, caretStart, caretEnd` – sets the content of a node. If that node is currently focused, it will set the position of the caret to caretStart and caretEnd. If no caretStart and caretEnd has been given, it will keep the previous caretPosition.
- `saveNode(node, content)` – saves a new content of a node. Used when the user changes the node content theirself.
- `deleteNode(node)` – deletes a node.
- `createNode(parent, index)` – creates a child to the parent, at given index.
- `moveNodes(start, end, desinationParent, destinationIndex)` – moves nodes from one place to another.
- `setSelection(start, start)` – saves and changes the selected nodes
- `setFocus(node)` – sets the focus to a specific node.
- `setCaret(caretStart, caretEnd)` – saves and changes the selection inside the node.
- `saveCaret(caretStart, caretEnd)` – saves the selection inside the node. Will be called if the user changes the selection theirselves.
- `noFocus()` – unfocuses a node or unselects nodes. 
- `setScroll()` – saves and changes the scroll position
- `saveScroll()` – saves the scroll position, used when the user scrolls the page theirselves.

## Tabs

Tabs are kind of like workspaces. There is a fixed amount of them (the amount depends on the screen size).

Every tab has
- `id` – the id of the tab. It will be displayed before the tabname
- `path` – the pagepath of the page opened in that tab
- `name` – the name of the tab, it will be the pagename by default
