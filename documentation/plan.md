# plan

Trenode is an Electron application.

The whole state of a page is kept in page files. (including focused block, scroll level, selected text)

## Data

A page file includes the following

- Page version
- Focused node
- Scrolled node (the topmost node on the screen)
- Scrolled node offset (fraction of how much of that node is already scrolled past)
- Nodes
	- example_node
		- content (string)
		- closed (bool, is the node closed)
		- children
			- nodes...
