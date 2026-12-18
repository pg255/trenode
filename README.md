# trenode

Trenode is a note-taking app inspired by [Logseq](https://logseq.com).

It is made with Electron.

# Guide

## Pages and nodes

In Trenode, everything is organized into pages and notes.

Every page has a path (e.g. `/page1/page2`). Every page is a a child of another page or a child of the root page. The root page is `/`. 

To create a page, check [pagelinks](#pagelink).

To delete a page, you need to delete every node the page has.

Here is how a Trenode page structure can look:
```
/                         (root page)
/mypage                   (child of root page)
/mypage/otherpage         (child of mypage)
/mypage/otherotherpage    (child of mypage)
/anotherpage              (child of root page)
/anotherpage/otherpage    (child of anotherpage)
```

Every page is made out of a tree of nodes. Every page has a list of nodes, which can have child nodes.
```
mypage

-this is a node
-this is a node too
-another node
	- child of "another node"
	- another child of "another node"
		- child of two nodes
```

## Node formatting

Trenode supports the following formatting:

- `# ` to `####### ` – headers with size h1 to h6
- `[[pagelink]]` – link to a page

## Pagelink

Pagelink is a link to a page. To create a page, you need to create a link for the page and open the page.

Pagelink can include a relative path or absolute path to a page.

```
[[mypage]]            (link to mypage, which is child of the page you are currently on)
[[mypage/otherpage]]  (link to otherpage, which is child of mypage, which is child of the page you are on)
[[/]]                 (link to the root page)
```

## Trenode folder

Every page has its own separate folder and file on the actual filesystem. So if you have pages `/`, `/mypage`, `/mypage/otherpage`, `/mypage/otherotherpage`, it is stored on the filesystem as follows.

```
treename/    (located in ~/.local/share/trenode/tree/)
	root/
		otherpage/
			otherpage.json
		otherotherpage/
			otherotherpage.json
		mypage.json
	root.json
```

# Documentation

Check [documentation/documentation.md](documentation/documentation.md)
