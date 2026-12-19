export const trenodeVersion = "0.0";
export const pageFormatVersion = 1;

// when creating a new page, this will be the content of the page
export const emptyPage = {
	version: 1,
	scroll: {
		element: 'path',
		offset: 0,
	},
	mode: {
		mode: 'focus',
		node: [0],
		start: 0,
		end: 0,
	},
	nodes: [
		{
			content: '# hello world',
			closed: false,
			nodes: [
				{
					content: '## hello world',
					closed: false,
					nodes: [],
				},
				{
					content: 'hello world',
					closed: false,
					nodes: [],
				},
				{
					content: '[[hello world]]',
					closed: false,
					nodes: [],
				},
			],
		},
		{
			content: 'hello world',
			closed: false,
			nodes: [],
		},
		{
			content: 'hello world',
			closed: false,
			nodes: [],
		},
	],
};
