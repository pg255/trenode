# trenode

Trenode is a node-taking app inspired by [logseq](https://logseq.com).

Check it out at [trenode.prog255.dev](https://trenode.prog255.dev) (coming soon)!

## Idea

A page is made of a tree of nodes. While a node is focused, you can edit it as markdown, otherwise it will be rendered.

There is a root page with path `/`. Every other page is under the root page. In a page you can reference its children with `[[mypage]]`.

On the disk, every page has its own folder named after itself, which includes the page content as plaintext in a file called `pagename.trenode` and other pages as other folders.

When changing a site on client, it sends the edited page to trenode server.

## Custom markdown

- `**text**` – **bold**
- `//italic//` – *italic*
- `__underlined__` – __underlined__
- `~~strike through~~` – ~~strike through~~
- `` `code` `` – `code`
- `==marked==` – <mark>marked</mark>
- `[https://trenode.prog255.dev](trenode)` – link
- `[[page link]]` – link to a **trenode** page
- `$$\frac{a}{b} = \sqrt{c}$$` – $\frac{a}{b} = \sqrt{c}$
- Any character with `\` before it will be a normal character, so it can be used to escape markdown
